# Espaço D'zane — site institucional

Landing page do ateliê Espaço D'zane, construída em React, Vite e Tailwind CSS. A seção de avaliações incorpora, por iframe, o widget independente publicado em `https://espaco-dzane-avaliacoes.vercel.app/widget`.

- Site publicado: https://espaco-dzane-site.vercel.app/
- Repositório: https://github.com/jvictorsantana21-wq/espaco-dzane-site

## Desenvolvimento

Requisitos: Node.js 20.19 ou superior e pnpm 11.19.0.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Validação e produção

```bash
pnpm check
pnpm build
pnpm preview
```

O build estático é gerado em `dist/`. O arquivo `vercel.json` configura o projeto como Vite e mantém o fallback de rotas para `index.html`.

## Documentação de origem

- `handoff/PROJECT_HANDOFF.md`: arquitetura, integrações e referência do Manus.
- `handoff/CODEX_MIGRATION.md`: verificações e ajustes realizados após a importação.
- `handoff/pnpm-lock.manus.yaml`: lockfile original preservado antes da normalização.
- `handoff/checksums.sha256`: manifesto original do pacote exportado.
- `handoff/checksums.migrated.sha256`: manifesto da versão organizada para GitHub/Vercel.
