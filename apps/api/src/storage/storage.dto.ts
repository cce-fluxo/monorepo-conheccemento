import { ConfirmUploadInput, CreateUploadInput, DownloadLink, UploadTicket } from '@repo/contracts';
import { createZodDto } from 'nestjs-zod';

export class CreateUploadDto extends createZodDto(CreateUploadInput) {}
export class ConfirmUploadDto extends createZodDto(ConfirmUploadInput) {}
export class UploadTicketDto extends createZodDto(UploadTicket, { codec: true }) {}
export class DownloadLinkDto extends createZodDto(DownloadLink, { codec: true }) {}
