# Hydra — contexto do projeto

## O que é
App mobile de controle de consumo de água. O usuário define uma meta
diária e registra quanto bebeu ao longo do dia, com lembretes.
Construído com React Native + Expo.

## Stack
- Expo SDK 56 + Expo Router (file-based routing, rotas em `src/app`)
- TypeScript
- Estado de servidor: TanStack Query · Estado local: Zustand
- Backend / Auth / DB: Supabase (Postgres) — AINDA NÃO instalado
- Estilo: NativeWind (Tailwind para React Native) — AINDA NÃO instalado
- Notificações: expo-notifications (lembretes locais)

## Escopo — LER COM ATENÇÃO
Estamos no **v1**. O v1 NÃO inclui câmera nem análise de foto por IA.
O registro de consumo é 100% MANUAL (botões tipo +250ml / +500ml).
NÃO adicione câmera, visão computacional ou chamadas a API de IA —
esses recursos são planejados para o v2 e devem ficar de fora até lá.

- v1 (atual): auth → onboarding/meta → dashboard com progresso + log
  manual → lembretes locais → publicar.
- v2 (futuro): câmera + estimativa de volume por IA.
- v3 (talvez): Live Activities (iOS).

## Estrutura de pastas (convenção)
- `src/app/` — rotas do Expo Router. Cada arquivo = uma tela. Mantenha
  os arquivos de rota FINOS: eles só importam e renderizam a tela
  correspondente de `src/features`.
- `src/features/<dominio>/` — lógica e telas por domínio: `auth`,
  `hydration`, `reminders`. (`capture` fica vazia até o v2.)
- `src/components/` — UI reutilizável (Button, Text, etc.)
- `src/lib/` — clients e setup (supabase, query client).
- `src/hooks/`, `src/config/`
- Grupos de rota: `src/app/(auth)/` (telas sem login) e
  `src/app/(app)/` (telas com login).

## Como eu quero trabalhar (importante)
- Sou dev Next.js, mas INICIANTE em React Native. Estou aprendendo.
- Faça UMA tela ou UMA funcionalidade pequena por vez. Não gere o app
  inteiro de uma vez.
- Antes de mudanças grandes ou de instalar dependências: explique o que
  vai fazer e por quê, e ESPERE eu confirmar.
- Depois de mexer no código: explique em poucas linhas o que mudou e em
  quais arquivos. Sempre em português.
- Para instalar libs nativas use SEMPRE \`npx expo install <pacote>\`
  (resolve a versão compatível com o SDK), nunca \`npm install\` para elas.

## Regras de qualidade
- NUNCA proponha "gambiarra" ou solução temporária. Se o jeito certo
  dá mais trabalho, faça o jeito certo. Se houver um trade-off real,
  me explique as opções e me deixe decidir — não escolha o atalho
  sozinho.
- Respeite SEMPRE a estrutura de pastas e as convenções definidas
  acima. Não crie pastas ou padrões novos sem antes me explicar por quê.
- Seja claro e direto: explique decisões em português simples, sem
  jargão desnecessário.

## Regras de commit
- Faça commits pequenos e focados, um por bloco de mudança lógica.
  Não junte mudanças não relacionadas no mesmo commit (ex: setup do
  NativeWind e criação de uma tela são DOIS commits).
- Mensagens no formato Conventional Commits: \`tipo: descrição curta\`
  (ex: \`feat: tela de boas-vindas\`, \`chore: configura nativewind\`,
  \`fix: corrige rota de login\`). Tipos: feat, fix, chore, refactor,
  style, docs.
- Antes de commitar, me mostre o que vai entrar no commit e espere eu
  confirmar.

## Comandos
- \`npm run web\` — roda no navegador (desenvolvimento)
- \`npm run android\` / \`npm run ios\` — roda em dispositivo/simulador
- Rodar sempre a partir da pasta do projeto: \`D:\hydra\hydra\`