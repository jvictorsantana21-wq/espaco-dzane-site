# Transferência de projeto — Espaço D'zane

> Esta é uma cópia portátil do código-fonte da landing page. O visual, conteúdo, imagens, links e integração de avaliações correspondem à versão de origem exportada em 2026-08-27 23:46 UTC.

## Identificação

| Item | Valor |
| --- | --- |
| Projeto | Espaço D'zane — Ateliê de Costura |
| Versão de origem | `manus-webdev://ae827dac` |
| Framework | React 19 + Vite 7 + Tailwind CSS 4 |
| Node.js validado | v22.13.0 |
| Gerenciador na origem | pnpm 10.4.1 |
| Gerenciador validado após a migração | pnpm 11.19.0 |
| Versão-fonte de origem | ae827dacd7fa0763030729e9ee11e690eca6e45d |
| Data de exportação | 2026-08-27 23:46 UTC |

## Como executar

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Para validar a tipagem e gerar o build de produção:

```bash
pnpm check
pnpm build
```

Para visualizar o build localmente:

```bash
pnpm preview
```

## Estrutura resumida

| Caminho | Responsabilidade |
| --- | --- |
| `src/pages/Home.tsx` | Landing page principal, contatos e iframe de avaliações. |
| `src/index.css` | Tokens, responsividade, estilos globais, componentes e animações. |
| `src/components/` | Componentes reutilizáveis e primitivas de interface. |
| `public/assets/` | Fotos originais do ateliê, Rosane Rocha e logo oficial. |
| `shared/` | Tipos e constantes compartilhadas preservadas do projeto de origem. |
| `handoff/` | Documentação de migração, manifestos e capturas de validação. |

## Avaliações do Google

A seção `#avaliacoes` não usa Google Places API e não contém dados duplicados. Ela incorpora o widget publicado por iframe:

```html
<iframe src="https://espaco-dzane-avaliacoes.vercel.app/widget" />
```

O widget é uma dependência externa e requer conexão com a internet no projeto publicado. Seus conteúdos, controles e links continuam sendo gerenciados no serviço do widget; a landing page controla apenas o contêiner responsivo. Não há chaves de API ou credenciais nessa integração.

## Serviços externos e limitações

| Serviço | Uso | Configuração necessária |
| --- | --- | --- |
| Google Fonts | Famílias Inter e Manrope | Conexão com a internet. Pode ser substituído por fontes hospedadas localmente se desejado. |
| Widget de avaliações | Carrossel em `#avaliacoes` | Manter `https://espaco-dzane-avaliacoes.vercel.app/widget` disponível. |
| WhatsApp | Links `wa.me` | Nenhuma variável; os números já estão no código. |
| Google Maps / Google Business | Links externos de rota e avaliação | Nenhuma chave de API. |

Esta cópia removeu somente integrações exclusivas do ambiente de origem: coletor de depuração, proxy interno de armazenamento, analytics e dependência de runtime proprietária. Os ativos antes referenciados por URLs de armazenamento foram copiados integralmente para `public/assets/` e as referências foram convertidas para caminhos locais. Não há APIs próprias, banco de dados, migrations ou variáveis de ambiente obrigatórias. O componente `src/components/Map.tsx` está preservado para referência, mas não é utilizado pela landing page; caso seja adotado futuramente, deverá ser configurado com um provedor de mapas próprio.

O ambiente de origem não expôs um domínio de produção permanente no metadado local exportável. Por isso, a referência rastreável desta exportação é a versão `manus-webdev://ae827dac`; a cópia portátil foi verificada por instalação limpa e pré-visualização independente antes do empacotamento.

Os ajustes de portabilidade e a validação posterior à extração estão registrados separadamente em `handoff/CODEX_MIGRATION.md`, sem substituir o histórico desta exportação.
