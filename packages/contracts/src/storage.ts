import { z } from 'zod';
import { IsoDateTime } from './common.js';

/** Tipos aceitos no upload. O servidor confere o conteúdo real depois do envio. */
export const UploadContentType = z.enum([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export const CreateUploadInput = z.object({
  contentType: UploadContentType,
  /** Tamanho em bytes; máximo de 5 MB. */
  size: z
    .number()
    .int()
    .min(1)
    .max(5 * 1024 * 1024),
});
export type CreateUploadInput = z.infer<typeof CreateUploadInput>;

/** URL assinada para o app enviar o arquivo direto ao bucket (PUT), válida por 5 minutos. */
export const UploadTicket = z.object({
  key: z.string(),
  uploadUrl: z.url(),
  expiresAt: IsoDateTime,
});

export const ConfirmUploadInput = z.object({ key: z.string().min(1).max(300) });

export const DownloadLink = z.object({
  url: z.url(),
  expiresAt: IsoDateTime,
});
