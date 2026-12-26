import { Injectable } from '@nestjs/common';

/**
 * Cada módulo com dado pessoal registra aqui como exportar e como apagar
 * (ou anonimizar) os dados de um titular. Assim a exportação e a exclusão
 * cobrem o sistema inteiro sem o módulo de privacidade conhecer cada tabela.
 */
export interface PrivacySection {
  /** Nome da seção na exportação, ex.: "notes". */
  name: string;
  export(userId: string): Promise<unknown>;
  /** Apaga ou anonimiza. Dado que a lei obriga a guardar (ex.: nota fiscal) fica. */
  erase(userId: string): Promise<void>;
}

@Injectable()
export class PrivacyRegistry {
  private readonly sections = new Map<string, PrivacySection>();

  register(section: PrivacySection): void {
    if (this.sections.has(section.name)) {
      throw new Error(`Seção de privacidade duplicada: ${section.name}`);
    }
    this.sections.set(section.name, section);
  }

  all(): PrivacySection[] {
    return [...this.sections.values()];
  }
}
