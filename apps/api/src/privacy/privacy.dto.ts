import {
  AcceptConsentInput,
  Consent,
  ConsentStatus,
  DataExport,
  DeletionRequest,
} from '@repo/contracts';
import { createZodDto } from 'nestjs-zod';

export class AcceptConsentDto extends createZodDto(AcceptConsentInput) {}
export class ConsentDto extends createZodDto(Consent, { codec: true }) {}
export class ConsentStatusDto extends createZodDto(ConsentStatus, { codec: true }) {}
export class DataExportDto extends createZodDto(DataExport, { codec: true }) {}
export class DeletionRequestDto extends createZodDto(DeletionRequest, { codec: true }) {}
