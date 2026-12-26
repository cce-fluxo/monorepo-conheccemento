#!/usr/bin/env node
// Hook de pre-commit: procura segredos no que está sendo commitado.
// Sem o gitleaks instalado, só avisa (o CI confere de qualquer jeito). Funciona em qualquer sistema.
import { spawnSync } from 'node:child_process';

const probe = spawnSync('gitleaks', ['version'], {
  stdio: 'ignore',
  shell: process.platform === 'win32',
});
if (probe.error || probe.status !== 0) {
  process.stdout.write(
    'gitleaks não está instalado: pulei a busca de segredos (o CI confere).\n' +
      'Para instalar: winget install Gitleaks.Gitleaks (Windows) ou brew install gitleaks (macOS).\n',
  );
  process.exit(0);
}

const result = spawnSync(
  'gitleaks',
  ['git', '--pre-commit', '--staged', '--redact', '--verbose', '--no-banner'],
  { stdio: 'inherit', shell: process.platform === 'win32' },
);
process.exit(result.status ?? 1);
