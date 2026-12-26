# Feature Specification: [FEATURE NAME]

<!--
  CCE: override do spec-template do Spec Kit (.specify/templates/overrides/).
  Escreva a spec em português. Mantenha os títulos das seções.
  As duas últimas seções ("Segurança e acesso" e "Dados pessoais (LGPD)") são da
  constituição do CCE (princípios I, II, VI e VII) e não podem ser removidas.
-->

**Feature Branch**: `[###-feature-name]`

**Created**: [DATE]

**Status**: Draft

**Input**: User description: "$ARGUMENTS"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.

  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - [Brief Title] (Priority: P1)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently - e.g., "Can be fully tested by [specific action] and delivers [specific value]"]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]
2. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 2 - [Brief Title] (Priority: P2)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 3 - [Brief Title] (Priority: P3)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

[Add more user stories as needed, each with an assigned priority]

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- What happens when [boundary condition]?
- How does system handle [error scenario]?

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: System MUST [specific capability, e.g., "allow users to create accounts"]
- **FR-002**: System MUST [specific capability, e.g., "validate email addresses"]
- **FR-003**: Users MUST be able to [key interaction, e.g., "reset their password"]
- **FR-004**: System MUST [data requirement, e.g., "persist user preferences"]
- **FR-005**: System MUST [behavior, e.g., "log all security events"]

*Example of marking unclear requirements:*

- **FR-006**: System MUST authenticate users via [NEEDS CLARIFICATION: auth method not specified - email/password, SSO, OAuth?]
- **FR-007**: System MUST retain user data for [NEEDS CLARIFICATION: retention period not specified]

### Key Entities *(include if feature involves data)*

- **[Entity 1]**: [What it represents, key attributes without implementation]
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]

## Assumptions

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right assumptions based on reasonable defaults
  chosen when the feature description did not specify certain details.
-->

- [Assumption about target users, e.g., "Users have stable internet connectivity"]
- [Assumption about scope boundaries, e.g., "Mobile support is out of scope for v1"]
- [Assumption about data/environment, e.g., "Existing authentication system will be reused"]
- [Dependency on existing system/service, e.g., "Requires access to the existing user profile API"]

## Segurança e acesso *(mandatory)*

<!--
  Constituição, princípios I e II. Responda sem falar de tecnologia.
  Se algo não estiver claro, use [NEEDS CLARIFICATION: ...].
-->

- **Quem pode usar**: [papéis que acessam cada história, ex.: "usuário logado", "admin"]
- **Posse**: [de quem é cada recurso e quem mais pode ver ou alterar, ex.: "o pedido é do cliente que o criou; só ele e o admin veem"]
- **Ações públicas (sem login)**: [nenhuma, ou a lista com o motivo de cada uma]
- **Ações sensíveis**: [ações que precisam de limite de tentativas, confirmação ou trilha de auditoria, ex.: "troca de e-mail", "exportação"]

## Dados pessoais (LGPD) *(mandatory se a feature cria, lê, altera, exporta ou apaga dado pessoal)*

<!--
  Constituição, princípios VI e VII. Uma linha por dado pessoal NOVO ou com uso novo.
  Base legal: art. 7º da LGPD (dado comum) ou art. 11 (dado sensível, como saúde).
  Se a feature não toca dado pessoal, escreva "Não se aplica" e apague a tabela.
  No mesmo PR, atualize docs/lgpd/ropa.md.
-->

| Dado | Titular | Finalidade | Base legal | Sensível? | Retenção | Compartilhado com |
| ---- | ------- | ---------- | ---------- | --------- | -------- | ----------------- |
| [ex.: telefone] | [ex.: cliente] | [ex.: avisar sobre o pedido] | [ex.: execução de contrato, art. 7º, V] | [não] | [ex.: até 5 anos após o último pedido] | [ex.: nenhum] |
