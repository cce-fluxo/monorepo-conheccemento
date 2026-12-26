import {
  CreateBucketCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import {
  Inject,
  Injectable,
  Logger,
  NotFoundException,
  type OnModuleInit,
  UnprocessableEntityException,
} from '@nestjs/common';
import type { CreateUploadInput } from '@repo/contracts';
import { randomUUID } from 'node:crypto';
import { ENV } from '../config/config.module.js';
import type { Env } from '../config/env.js';
import { matchesSignature } from './file-signature.js';

const URL_TTL_SECONDS = 5 * 60;
const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

/**
 * Arquivos em bucket privado. O app envia direto ao bucket por URL assinada (5 min);
 * a pasta é decidida aqui, nunca pelo cliente. Depois do envio, o app chama
 * confirmUpload, que confere o conteúdo real e apaga o arquivo se não bater.
 */
@Injectable()
export class StorageService implements OnModuleInit {
  private readonly logger = new Logger(StorageService.name);
  private readonly s3: S3Client;

  constructor(@Inject(ENV) private readonly env: Env) {
    this.s3 = new S3Client({
      region: env.S3_REGION,
      endpoint: env.S3_ENDPOINT,
      forcePathStyle: env.S3_FORCE_PATH_STYLE,
      credentials: { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY },
    });
  }

  /** Em desenvolvimento local, cria o bucket privado se ainda não existir. */
  async onModuleInit() {
    if (this.env.APP_ENV !== 'local' || this.env.NODE_ENV === 'test') return;
    try {
      await this.ping();
    } catch {
      try {
        await this.s3.send(new CreateBucketCommand({ Bucket: this.env.S3_BUCKET }));
        this.logger.log(`Bucket ${this.env.S3_BUCKET} criado`);
      } catch (error) {
        this.logger.warn({ err: error }, 'Armazenamento indisponível; rode pnpm db:up');
      }
    }
  }

  private userPrefix(userId: string) {
    return `users/${userId}/`;
  }

  async createUpload(userId: string, input: CreateUploadInput) {
    const key = `${this.userPrefix(userId)}${randomUUID()}.${EXTENSIONS[input.contentType]}`;
    const command = new PutObjectCommand({
      Bucket: this.env.S3_BUCKET,
      Key: key,
      ContentType: input.contentType,
      ContentLength: input.size,
    });
    const uploadUrl = await getSignedUrl(this.s3, command, { expiresIn: URL_TTL_SECONDS });
    return { key, uploadUrl, expiresAt: new Date(Date.now() + URL_TTL_SECONDS * 1000) };
  }

  /** Lê os primeiros bytes e confere com o tipo declarado. */
  async confirmUpload(userId: string, key: string) {
    this.assertOwnKey(userId, key);
    const object = await this.s3.send(
      new GetObjectCommand({ Bucket: this.env.S3_BUCKET, Key: key, Range: 'bytes=0-15' }),
    );
    const bytes = (await object.Body?.transformToByteArray()) ?? new Uint8Array();
    if (!object.ContentType || !matchesSignature(object.ContentType, bytes)) {
      await this.s3.send(new DeleteObjectCommand({ Bucket: this.env.S3_BUCKET, Key: key }));
      throw new UnprocessableEntityException(
        'O conteúdo do arquivo não corresponde ao tipo informado.',
      );
    }
    return this.createDownload(userId, key);
  }

  async createDownload(userId: string, key: string) {
    this.assertOwnKey(userId, key);
    const command = new GetObjectCommand({ Bucket: this.env.S3_BUCKET, Key: key });
    const url = await getSignedUrl(this.s3, command, { expiresIn: URL_TTL_SECONDS });
    return { url, expiresAt: new Date(Date.now() + URL_TTL_SECONDS * 1000) };
  }

  /** Usado pelo /health. */
  async ping(): Promise<void> {
    await this.s3.send(new HeadBucketCommand({ Bucket: this.env.S3_BUCKET }));
  }

  private assertOwnKey(userId: string, key: string) {
    if (!key.startsWith(this.userPrefix(userId)) || key.includes('..')) {
      throw new NotFoundException('Arquivo não encontrado.');
    }
  }
}
