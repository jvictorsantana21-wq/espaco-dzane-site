# Migração e validação local

## Preservação da origem

- Arquivo recebido: `espaco-dzane-site-fonte-completo.zip`
- SHA-256 do ZIP: `1D88DA8266730024BC7E476C4C8506D5C2292EA9F679530D2C639A5FD2634790`
- Referência Manus: `manus-webdev://ae827dac`
- O ZIP original permaneceu inalterado em `C:\Users\Digital V8\Downloads`.
- O lockfile original foi copiado para `handoff/pnpm-lock.manus.yaml` antes da normalização.

## Ajustes de portabilidade

1. O projeto recebeu um `pnpm-workspace.yaml` próprio para não herdar o workspace do widget vizinho.
2. O alias `@/*` do TypeScript foi corrigido de `client/src/*` para `src/*`.
3. A verificação TypeScript passou a partir dos pontos de entrada reais (`src/main.tsx` e `vite.config.ts`), incluindo transitivamente todo o código usado pela landing page sem remover o scaffold preservado.
4. O lockfile foi reconstruído com pnpm 11.19.0. Três dependências transitivas publicadas no mesmo dia da migração foram fixadas nas versões anteriores já validadas pela política local de cadeia de suprimentos.
5. Apenas o script de instalação do `esbuild`, necessário ao Vite, foi autorizado em `allowBuilds`.

## Resultado técnico

- GitHub: `https://github.com/jvictorsantana21-wq/espaco-dzane-site`.
- Publicação principal: `https://www.dzane.com.br/`.
- Endereço técnico da Vercel: `https://espaco-dzane-site.vercel.app/`.
- Instalação reproduzível: `pnpm install --frozen-lockfile`.
- Tipagem da aplicação: `pnpm check`, sem erros.
- Build de produção: `pnpm build`, concluído sem erros.
- Saída: `dist/`.
- Navegador desktop e mobile: conteúdo íntegro, sem overflow horizontal, imagens carregadas e nenhum erro ou overlay do Vite.
- Widget incorporado: iframe carregado dentro da landing page, com nota 5,0, 89 avaliações, depoimentos, carrossel e links externos disponíveis.
- Manifesto desta versão: `handoff/checksums.migrated.sha256`.

O widget de avaliações e o Google Fonts continuam sendo recursos externos e dependem de internet, conforme documentado no handoff original.
