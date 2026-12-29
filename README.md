# Espaço Dzane — site institucional

Landing page do ateliê Espaço Dzane, em Campo Grande (Rio de Janeiro - RJ), construída em React, Vite e Tailwind CSS.

- Site publicado: https://www.dzane.com.br/
- Repositório: https://github.com/jvictorsantana21-wq/espaco-dzane-site
- Endereço: Rua João Gualberto Braga, 96 — Campo Grande, Rio de Janeiro - RJ, CEP 23092-520
- Horário: segunda a sexta-feira, das 10h às 19h (aceita envio e retirada por Uber Moto / motoboy)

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

O build estático é gerado em `dist/`. O arquivo `vercel.json` configura o projeto como Vite, adiciona headers de segurança/cache (e `X-Robots-Tag: noindex, nofollow` no domínio técnico `espaco-dzane-site.vercel.app`) e mantém o fallback de rotas para `index.html`.

## SEO e avaliações

- Os depoimentos do Google (`5,0 · 89 avaliações`) são renderizados em HTML nativo dentro de `src/pages/Home.tsx`, sem depender de `iframe` externo.
- `index.html` inclui Open Graph, Twitter Card, preload da imagem principal e dados estruturados JSON-LD (`WebSite`, `LocalBusiness` e `FAQPage`).
- `public/robots.txt`, `public/sitemap.xml` e `public/site.webmanifest` acompanham o build.

## Documentação de origem

- `handoff/PROJECT_HANDOFF.md`: arquitetura, integrações e referência do Manus.
- `handoff/CODEX_MIGRATION.md`: verificações e ajustes realizados após a importação.
- `handoff/pnpm-lock.manus.yaml`: lockfile original preservado antes da normalização.
- `handoff/checksums.sha256`: manifesto original do pacote exportado.
- `handoff/checksums.migrated.sha256`: manifesto da versão organizada para GitHub/Vercel.
