# 0002. Um repositório por projeto, criado a partir do cce-base

- **Status:** Aceita
- **Data:** 2026-12-01

## Contexto

Cada projeto do CCE começou do zero, a partir do gerador padrão do framework, e os três
repetiram os mesmos erros. Era preciso escolher entre um repositório único com todos os projetos
ou um repositório por projeto partindo de um modelo comum.

## Decisão

O `cce-base` é um **template no GitHub**. Cada projeto novo nasce como cópia dele, num
repositório próprio, com API, web e mobile juntos. Projetos existentes (Samba e Makers) adotam as
peças aos poucos; o 220 Decibéis é o piloto.

Levar melhorias do modelo para projetos já criados (por exemplo, com pacotes versionados
`@cce/*`) fica para a **segunda fase**. Por ora, cada projeto copia do template.

## Alternativas consideradas

- **Um monorepo com todos os projetos:** mistura clientes, permissões e ciclos de deploy
  diferentes.
- **Pacotes versionados desde o início:** exige manutenção e dono do modelo, ainda a definir.

## Consequências

- Cada cliente tem seu repositório, permissões e histórico.
- Correções no modelo não chegam sozinhas aos projetos; até a segunda fase, são copiadas à mão.
- Dono do modelo: a definir.
