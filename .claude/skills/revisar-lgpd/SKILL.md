---
name: revisar-lgpd
description: Confere se uma mudança do cce-base trata dados pessoais conforme a LGPD e a constituição do CCE (finalidade e base legal na spec, RoPA, logs, criptografia de dado sensível, exportação, exclusão e retenção). Use quando a mudança cria, lê, altera, exporta ou apaga dado pessoal, ou quando pedirem "revisão de LGPD" ou "isso pode guardar CPF?".
---

# Revisar LGPD

Dado pessoal é qualquer informação ligada a uma pessoa identificada ou identificável: nome,
e-mail, CPF, telefone, endereço, foto, localização, IP, dados de pagamento. Dado sensível (art. 5º,
II da LGPD) inclui saúde, biometria, religião, opinião política e origem racial. Dado bancário não
é "sensível" pela lei, mas no CCE recebe a mesma proteção.

## Passos

1. Pegue o diff (`git diff origin/main...HEAD`) e a spec citada no PR.
2. Liste cada dado pessoal novo ou com uso novo: schema do Prisma em `apps/api/prisma/`, schemas
   em `packages/contracts`, formulários no web e no mobile.
3. Para cada dado, confira:
   - A spec tem a linha na tabela "Dados pessoais (LGPD)": titular, finalidade, base legal,
     se é sensível, retenção e com quem é compartilhado.
   - `docs/lgpd/ropa.md` foi atualizado no mesmo PR.
   - O dado é necessário para a finalidade. Se não for, sugira não coletar.
   - Se é sensível ou bancário: está marcado para criptografia de campo.
   - Não aparece em log, mensagem de erro, evento do Sentry, URL ou query string.
   - Não sai na resposta além do que o schema de saída lista.
   - O modelo entra na exportação (`GET /me/export`) e na exclusão ou anonimização
     (`DELETE /me`) do módulo `privacy`.
   - Tem regra de retenção (o job apaga ou anonimiza quando vence).
   - Arquivos com dado pessoal (fotos, documentos) ficam em bucket privado.
4. Menor de idade: se a feature pode ter usuário menor, confira se o fluxo de consentimento do
   responsável está ativo no projeto.
5. Seeds e testes: só dado falso (`@example.com`, CPF de teste gerado).

## Saída

Use o formato do roteiro da skill `revisar-seguranca` (`.claude/skills/revisar-seguranca/roteiro.md`) (Bloqueantes, Importantes, Sugestões). São bloqueantes: dado
pessoal novo sem finalidade ou base legal na spec, dado pessoal em log, dado sensível sem
criptografia e dado real de produção em seed, teste ou fixture.

## Limites

Esta skill não substitui o Encarregado (DPO) nem o jurídico. Na dúvida sobre base legal, aponte
como "Importante" e peça validação do Encarregado (a definir).
