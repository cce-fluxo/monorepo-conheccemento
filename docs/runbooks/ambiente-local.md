# Runbook: ambiente local

Do clone ao `pnpm dev` funcionando, no macOS, no Linux e no Windows. Depois da instalação, os
comandos `pnpm` são os mesmos nos três sistemas; no Windows, rode tudo no PowerShell.

## Pré-requisitos

| O quê                   | macOS e Linux                                                                         | Windows 10 ou 11                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Node 24 LTS (mínimo 24) | [nvm](https://github.com/nvm-sh/nvm)                                                  | [fnm](https://github.com/Schniz/fnm): `winget install Schniz.fnm`                            |
| Docker                  | Docker Desktop, OrbStack ou Colima                                                    | Docker Desktop com WSL 2: `winget install Docker.DockerDesktop`                              |
| Git                     | Já vem no sistema ou `brew install git`                                               | Git for Windows: `winget install Git.Git` (traz o Git Bash, que roda os scripts do Spec Kit) |
| gitleaks (opcional)     | `brew install gitleaks`                                                               | `winget install Gitleaks.Gitleaks`                                                           |
| GitHub CLI (`gh`)       | `brew install gh` ([outras formas no Linux](https://github.com/cli/cli#installation)) | `winget install GitHub.cli`                                                                  |

Sem o gitleaks, o hook de commit só avisa e o CI faz a busca de segredos. Sem o `gh`, o Claude não
consegue abrir o PR: ele entrega a descrição pronta e você abre pelo GitHub.

### Só no Windows, uma vez por máquina

Abra o PowerShell como usuário comum (não precisa de administrador), salvo onde indicado.

```powershell
# 1. Permite rodar os atalhos do pnpm e do fnm no PowerShell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

# 2. Faz o fnm trocar a versão do Node sozinho ao entrar na pasta do projeto (lê o .nvmrc)
if (!(Test-Path $PROFILE)) { New-Item -Path $PROFILE -ItemType File -Force }
Add-Content $PROFILE 'fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression'

# 3. Git: caminhos longos (o node_modules tem muitos) e quebras de linha como estão no repositório
git config --global core.longpaths true
git config --global core.autocrlf false
```

Feche e abra o PowerShell depois disso.

O Docker Desktop precisa do WSL 2. Se ele pedir, rode `wsl --install` num PowerShell **de
administrador** e reinicie o computador.

O repositório força quebra de linha LF em todos os arquivos (`.gitattributes`), então os scripts
e o Prettier funcionam igual no Windows. Clone numa pasta de caminho curto, por exemplo
`C:\dev\meu-projeto`.

## Primeira vez

**1. Node na versão do projeto.** Rode na raiz do repositório:

```bash
# macOS e Linux
nvm install && nvm use
```

```powershell
# Windows
fnm install; fnm use
```

**2. Do pnpm em diante, igual nos três sistemas:**

```bash
corepack enable   # ativa o pnpm na versão do package.json
pnpm install      # dependências e hooks do git
pnpm env:init     # cria o .env de cada app a partir do .env.example, com segredos locais novos
pnpm db:up        # Postgres, Mailpit e RustFS (S3) no Docker
pnpm db:migrate   # aplica as migrações
pnpm db:seed      # cria dados falsos para desenvolver
pnpm dev          # sobe API, web, admin e o Expo
```

Se o `corepack enable` der erro de permissão (comum quando o Node foi instalado em
`C:\Program Files`), rode `npm install -g pnpm@10.26.2` no lugar dele.

O `.env` nunca entra no git e só tem valores de desenvolvimento. O `pnpm env:init` nunca
sobrescreve um `.env` que já existe. Segredos de homologação e produção ficam só no cofre da
hospedagem; ninguém precisa deles na máquina.

**3. Login no GitHub pelo terminal**, uma vez por máquina. É com ele que a skill `preparar-pr`
abre o PR (sempre como rascunho, na sua conta):

```bash
gh auth login     # escolha GitHub.com, HTTPS e login pelo navegador
gh auth status    # confere se deu certo
```

**Prefere o WSL 2 no Windows?** Funciona: clone o projeto dentro do Linux (por exemplo em
`~/dev`, nunca em `/mnt/c/...`, que é bem mais lento) e siga os passos de macOS e Linux. O Docker
Desktop é compartilhado com o WSL.

## Endereços

| O quê                         | Onde                                                       |
| ----------------------------- | ---------------------------------------------------------- |
| API                           | http://localhost:3333                                      |
| Documentação da API (Swagger) | http://localhost:3333/docs (só fora de produção)           |
| Web                           | http://localhost:3000                                      |
| Admin                         | http://localhost:3001                                      |
| Mobile                        | Expo, pelo terminal do `pnpm dev`                          |
| Mailpit (e-mails enviados)    | http://localhost:8025                                      |
| RustFS (console do S3 local)  | http://localhost:9001 (`rustfs-dev` / `rustfs-dev-secret`) |
| Postgres                      | `localhost:5432`, usuário `app`, senha `app`, banco `app`  |

Logins do seed (senha `senha-de-teste-123`): `admin@example.com` (admin) e `ana@example.com`.

Os e-mails do ambiente local (cadastro, recuperação de senha) não saem para a internet: todos
caem no Mailpit. O bucket privado da aplicação é criado pela API ao subir com `APP_ENV=local`.

## Onde rodar o app mobile

| Onde                     | Sistema                | `EXPO_PUBLIC_API_URL` em `apps/mobile/.env` |
| ------------------------ | ---------------------- | ------------------------------------------- |
| Simulador do iOS         | Só macOS (com Xcode)   | `http://localhost:3333`                     |
| Emulador do Android      | Windows, macOS e Linux | `http://10.0.2.2:3333`                      |
| Celular físico (Expo Go) | Qualquer um            | `http://<IP do computador na rede>:3333`    |

- No emulador do Android, `localhost` é o próprio emulador; `10.0.2.2` é o seu computador.
- No celular físico, ele e o computador precisam estar na mesma rede Wi-Fi. Para achar o IP:
  `ipconfig` no Windows (campo "Endereço IPv4"), `ipconfig getifaddr en0` no macOS, `hostname -I`
  no Linux.
- No Windows, na primeira vez que a API subir, o Firewall pergunta se o Node.js pode aceitar
  conexões: permita em **redes privadas**, senão o celular não alcança a API.
- Depois de mudar o `.env` do mobile, reinicie o Expo (`pnpm dev` de novo).

## Dia a dia

| Quero...                                 | Comando                                                        |
| ---------------------------------------- | -------------------------------------------------------------- |
| Conferir tudo antes do PR                | `pnpm check` e `pnpm --filter api test:e2e`                    |
| Testes da API sem banco                  | `pnpm --filter api test`                                       |
| Testes da API com banco (usa `app_test`) | `pnpm --filter api test:e2e`                                   |
| Criar migração                           | `pnpm --filter api exec prisma migrate dev --name <descricao>` |
| Regenerar o cliente da API               | `pnpm gen:client`                                              |
| Criar `.env` de app novo                 | `pnpm env:init`                                                |
| Desligar os serviços (mantém os dados)   | `pnpm db:down`                                                 |

## Problemas comuns

### Em qualquer sistema

- **Porta ocupada (3000, 3001, 3333, 5432, 8025, 9000, 9001):** outro programa está usando a
  porta, por exemplo um Postgres instalado direto na máquina. Pare-o, ou mude a porta no
  `docker-compose.yml` e no `.env`. Para ver quem usa a porta: `lsof -i :5432` (macOS e Linux) ou
  `netstat -ano | findstr :5432` (Windows; o último número é o PID, que aparece no Gerenciador de
  Tarefas).
- **`pnpm db:check` reclama de `app_shadow`:** o script `docker/postgres-init.sql` só roda quando
  o volume do Postgres é criado. Para recriar do zero (apaga os dados locais):
  `docker compose down -v` e `pnpm db:up`.
- **A API não sobe e cita uma variável:** a variável falta no seu `.env`. Compare com o
  `.env.example` do app.
- **Commit recusado pelo hook:** a mensagem precisa seguir Conventional Commits, por exemplo
  `feat(web): adiciona tela de perfil`.

### No Windows

- **"pnpm.ps1 não pode ser carregado porque a execução de scripts foi desabilitada":** falta o
  `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` da preparação.
- **`fnm` ou `node` não encontrado depois de instalar:** feche e abra o PowerShell. Se continuar,
  confira se a linha do fnm está no arquivo aberto por `notepad $PROFILE`.
- **Erro de caminho longo (`ENAMETOOLONG`, "Filename too long"):** confira o
  `git config --global core.longpaths true` e clone num caminho curto (`C:\dev`). Se ainda falhar,
  ative caminhos longos no Windows num PowerShell **de administrador** e reinicie:
  `New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name LongPathsEnabled -Value 1 -PropertyType DWORD -Force`
- **O Prettier acusa `Delete ␍` num arquivo:** o editor salvou o arquivo com CRLF. Rode
  `pnpm format`. No VS Code, instale as extensões recomendadas do projeto (a EditorConfig mantém
  o LF sozinha).
- **Docker Desktop não inicia ou reclama do WSL:** rode `wsl --update` num PowerShell de
  administrador e reinicie o Docker Desktop.
- **`pnpm install` ou `pnpm dev` muito lentos:** o antivírus do Windows verifica cada arquivo do
  `node_modules`. Usar um [Dev Drive](https://learn.microsoft.com/windows/dev-drive/) ou o WSL 2
  costuma resolver.
