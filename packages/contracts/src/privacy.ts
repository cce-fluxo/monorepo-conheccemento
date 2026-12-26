import { z } from 'zod';
import { IsoDateTime } from './common.js';

/** Documentos que o titular aceita. A versão muda quando o texto muda. */
export const LegalDocument = z.enum(['terms', 'privacy']);
export type LegalDocument = z.infer<typeof LegalDocument>;

export const ConsentChannel = z.enum(['web', 'admin', 'mobile']);

export const AcceptConsentInput = z.object({
  document: LegalDocument,
  version: z.string().min(1).max(20),
  channel: ConsentChannel,
});
export type AcceptConsentInput = z.infer<typeof AcceptConsentInput>;

export const Consent = z.object({
  id: z.uuid(),
  document: LegalDocument,
  version: z.string(),
  channel: ConsentChannel,
  acceptedAt: IsoDateTime,
});

/** Situação de aceite: o front pede novo aceite quando pending é true. */
export const ConsentStatus = z.object({
  documents: z.array(
    z.object({
      document: LegalDocument,
      currentVersion: z.string(),
      acceptedVersion: z.string().nullable(),
      pending: z.boolean(),
    }),
  ),
});

/** Exportação pelo titular (LGPD, art. 18). Cada módulo entrega a sua parte. */
export const DataExport = z.object({
  exportedAt: IsoDateTime,
  sections: z.record(z.string(), z.unknown()),
});

export const DeletionRequest = z.object({
  /** A conta fica bloqueada já e é anonimizada nesta data. */
  scheduledFor: IsoDateTime,
});
