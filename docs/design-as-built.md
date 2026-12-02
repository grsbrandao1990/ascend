---
version: alpha
name: Ascend (estado atual implementado)
description: Retrato do design system do Ascend como está no código em dez/2026 — dark-only, violeta + ciano, Inter, Tailwind v4. Serve de ponto de partida para um overhaul de cores e detalhes.
colors:
  background: "#0F0F18"
  surface: "#1A1A2A"
  surface-raised: "#24243A"
  primary: "#7C5CFC"
  primary-hover: "#9277FF"
  on-primary: "#FFFFFF"
  accent: "#2DD4BF"
  on-accent: "#08231F"
  on-surface: "#F4F4F8"
  on-surface-variant: "#A0A0B8"
  border: "#2E2E44"
  success: "#4ADE80"
  warning: "#F5A623"
  error: "#F2555A"
  info: "#5B9DF9"
  status-todo: "#A0A0B8"
  status-doing: "#5B9DF9"
  status-waiting: "#F5A623"
  status-done: "#4ADE80"
  priority-p1: "#F2555A"
  priority-p2: "#F5A623"
  priority-p3: "#5B9DF9"
  brand-logo-lilac: "#C4B5FD"
  brand-logo-pale: "#E8DFFF"
  login-fiber-line: "#322241"
  login-fiber-glow: "#7C5CFC"
typography:
  page-title:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  section-label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: "0.05em"
    textTransform: uppercase
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  ui-label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  micro:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 500
    lineHeight: 15px
  stat-value:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    fontFeature: "tnum"
  celebration-title:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
  celebration-level:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  bare: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 16px
  full: 9999px
spacing:
  unit: 4px
  tight: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
  section: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.md}"
    padding: "6px 12px (toolbar) | 8px 16px (form)"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  input-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "16px | 20px"
  dialog:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
  task-row:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  task-row-hover:
    backgroundColor: "{colors.surface-raised}"
  nav-item:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  nav-item-hover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
  nav-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  chip:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  xp-bar:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.full}"
    height: 6px
  level-badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    size: 28px
---

# Ascend — design como implementado

## Como usar este documento

Este arquivo descreve o que **o código faz hoje**, não o que foi planejado. O planejamento original está em `docs/design.md` (versão alpha, escrita no início do projeto); a seção "Divergências do spec original" no fim lista onde os dois se afastam. Em qualquer conflito, vale o código.

Pensado para alimentar outra IA num overhaul de cores e detalhes. O que ela precisa saber sobre a arquitetura de estilo:

- **Stack:** Next.js 16 + Tailwind CSS 4.3 (config em CSS, sem `tailwind.config`), fonte Inter via `next/font`, ícones `lucide-react`.
- **Fonte única dos tokens:** `src/app/globals.css`. As variáveis em `:root` são expostas ao Tailwind por `@theme inline` e viram classes (`bg-surface`, `text-on-surface-variant`, `border-border`, `bg-primary`…). Trocar um valor em `:root` repinta quase todo o app.
- **Onde o token não alcança** (cores escritas direto no código, que o overhaul precisa tratar à mão): ver "Cores fora do sistema de tokens".
- **Só tema escuro.** Não existe tema claro, `prefers-color-scheme` ou classe `dark`.
- **Idioma da interface:** português do Brasil, segunda pessoa informal.

## Overview

O Ascend é um gerenciador de tarefas pessoal e de equipe com camada de RPG: cada tarefa concluída rende XP, sobe nível, cumpre metas diária/semanal/mensal e dispara celebrações. O desktop é o uso principal, aberto o dia todo. O visual busca foco com uma faísca de progressão: superfícies escuras e frias em violeta-azulado, um violeta de marca para ação e navegação, e um ciano-esverdeado reservado à energia de jogo (XP, nível, metas cumpridas).

A voz do produto é a de um coach direto e simples, em textos curtos: "Não consegui atualizar. Tenta de novo.", "Sem tarefas aqui.", "Conclua sua primeira tarefa para começar a ganhar XP.", "Sua produtividade, com a progressão de um RPG."

## Colors

### Tokens principais

Usos contados em `src/` (classes Tailwind), para dimensionar o impacto de mexer em cada cor:

| Token | Valor | Papel | Usos |
|---|---|---|---|
| `background` | `#0F0F18` | fundo da página; fundo de cartão kanban; texto do check | 5 + fundo do `body` |
| `surface` | `#1A1A2A` | sidebar, topbar, cartões, inputs, linhas de tabela | 40 |
| `surface-raised` | `#24243A` | hover de linhas/itens, diálogos, chips, trilho da barra de XP, skeletons | 33 |
| `primary` | `#7C5CFC` | botão principal, item de nav ativo, foco, badge de notificação | 22 |
| `primary-hover` | `#9277FF` | hover do botão principal | 11 |
| `on-primary` | `#FFFFFF` | texto sobre `primary` | 20 |
| `accent` | `#2DD4BF` | XP, nível, meta concluída, toast de XP, Level Up | 5 classes + ~14 usos inline (hex/rgba) |
| `on-accent` | `#08231F` | número dentro do badge de nível | 1 (inline) |
| `on-surface` | `#F4F4F8` | texto principal | 92 |
| `on-surface-variant` | `#A0A0B8` | texto secundário, ícones inativos, rótulos | 113 (a cor mais usada) |
| `border` | `#2E2E44` | bordas, divisórias, trilho de scrollbar | 47 |
| `success` | `#4ADE80` | check de tarefa concluída; status "Concluído" | 2 |
| `warning` | `#F5A623` | tarefa vencida; status "Aguardando"; prioridade 2 | 3 |
| `error` | `#F2555A` | erro de sistema, exclusão; prioridade 1 | 10 |
| `info` | `#5B9DF9` | status "Fazendo"; prioridade 3 | 0 como classe (só via mapas em `lib/`) |

Regra de cor semântica já adotada: **tarefa vencida é `warning` (âmbar), nunca `error`**. `error` fica para falha e exclusão.

### Mapas semânticos (hex duplicado em `src/lib/`, não usa as variáveis)

| Conceito | Valor | Cor |
|---|---|---|
| Status `todo` — A Fazer | `status-todo` | `#A0A0B8` |
| Status `doing` — Fazendo | `status-doing` | `#5B9DF9` |
| Status `waiting` — Aguardando Retorno/Aprovação | `status-waiting` | `#F5A623` |
| Status `done` — Concluído | `status-done` | `#4ADE80` |
| Prioridade `p1` — Urgente | `priority-p1` | `#F2555A` |
| Prioridade `p2` — Importante | `priority-p2` | `#F5A623` |
| Prioridade `p3` — Resolver | `priority-p3` | `#5B9DF9` |

O pill de status usa a cor com **alpha 22 hex (≈13%)** como fundo e a cor cheia como texto (`${color}22`).

### Paletas de dados (qualitativas, fora dos tokens)

- **Cor de usuário** (`src/lib/userColor.ts`, 10 cores, escolhida por hash do ID): `#7C5CFC #2DD4BF #F5A623 #5B9DF9 #10B981 #EC4899 #F97316 #A78BFA #34D399 #60A5FA`. Aparece em avatar (inicial em branco), filtro de responsável e seletor de membro (fundo `cor+18/22`, borda e texto na cor).
- **Cor de projeto** (`src/components/projects/ProjectForm.tsx`, 14 cores escolhidas pelo usuário): `#7C5CFC #A78BFA #E879F9 #EC4899 #F43F5E #FB923C #FBBF24 #4ADE80 #34D399 #2DD4BF #38BDF8 #60A5FA #F5A623 #94A3B8`. Aparece como bolinha, **borda esquerda de 3px do cartão kanban**, segmentos do gráfico semanal e fatias da pizza.
- As duas paletas misturam as cores de marca e as semânticas (`#7C5CFC`, `#2DD4BF`, `#F5A623`, `#5B9DF9`, `#4ADE80`), então uma bolinha de projeto pode ser idêntica a um sinal de estado.

### Marca e assets

- **Logos** (`public/logo-horizontal.svg`, `public/logo-square.svg`): lilás `#C4B5FD` (12 ocorrências) e `#E8DFFF` (6), com `#0F0F18` e `#FFFFFF` embutidos. Cada SVG tem ~147 KB, o que indica imagem raster dentro do SVG; as cores da marca ficam presas ao arquivo.
- **Badges de rank** (`public/badges/*.svg`, 4 níveis): usam os hex dos tokens **embutidos** (`#2DD4BF`, `#7C5CFC`, `#9277FF`, `#F4F4F8`, `#24243A`, `#1A1A2A`, `#2E2E44`). Não seguem variáveis CSS. Trocar a paleta exige regenerar os 4 SVGs.
- **Fundo do login** (`GhostFibers`, canvas WebGL via `ogl`): `lineColor #322241`, `glowColor #7C5CFC`; os defaults do componente (`#140E35` / `#3437A0`) também estão fixos em `GhostFibers.tsx`.

### Cores fora do sistema de tokens

Tudo abaixo está escrito direto, sem variável:

| Onde | O quê |
|---|---|
| `rgba(45,212,191, 0.08–0.5)` | glow do accent, repetido em 5 arquivos: `XpBar`, `XpToast`, `LevelUpOverlay`, `CelebrationModal`, `profile/page.tsx` (GoalCard) |
| `rgba(124,92,252, 0.10–0.35)` | glow do primary: `SpotlightOverlay` (hover da nav) e `CelebrationModal` (metas) |
| `#08231F`, `#2DD4BF`, `#7C5CFC` | `LevelBadge`, `CelebrationModal`, `LevelUpOverlay`, `XpToast` repetem hex em `style={{}}` |
| `#fff` | texto de avatar em `TaskRow`, `KanbanCard`, `AssigneeFilter` |
| `rgba(0,0,0,0.55)` | véu do `CelebrationModal`; o `Dialog` usa `bg-black/60`; o Level Up usa `bg-background/80` |

Não há variável do tipo `--accent-rgb`, então mudar a cor do accent exige trocar o hex `#2DD4BF` e os `rgba(45,212,191,…)` (mais de uma dúzia de ocorrências nesses 5 arquivos) separadamente.

### Acessibilidade medida (WCAG 2.x)

Contrastes calculados sobre os valores reais acima:

| Combinação | Razão | Leitura |
|---|---|---|
| `on-surface` sobre `surface` | 15,6:1 | ok |
| `on-surface-variant` sobre `surface` / `surface-raised` | 6,7:1 / 5,9:1 | ok |
| `accent`, `warning`, `info`, `success` como texto sobre `surface` | 9,2 / 8,5 / 6,2 / 9,8 | ok |
| `error` como texto sobre `surface` | 5,1:1 | ok |
| `on-primary` branco sobre `primary` (botão, nav ativo) | **4,38:1** | abaixo de 4,5:1 em texto de 14px |
| `on-primary` branco sobre `primary-hover` | **3,33:1** | piora no hover |
| `primary` como texto sobre `surface` (`text-primary`, link do `ErrorState`) | **3,91:1** | abaixo de 4,5:1 |
| `on-surface-variant` a 50% / 30% de opacidade sobre `surface` | **2,67 / 1,75:1** | falha (4 usos: 50% e 40% em `ProjectList`/`TaskComments`, 30% no `calendar`) |
| `border` sobre `surface` | **1,30:1** | borda de input/cartão quase invisível (WCAG 1.4.11 pede 3:1 para limite de componente) |
| `surface` sobre `background`; `surface-raised` sobre `surface` | **1,11 / 1,13:1** | a hierarquia de profundidade é muito sutil |
| inicial branca sobre cor de avatar | 1,86 a 4,38:1; só `#7C5CFC` e `#EC4899` passam de 3:1 | 8 das 10 cores falham |

O `docs/design.md` afirma "todo texto atinge AA", o que não vale para o botão primário e para esses casos.

## Typography

Fonte única: **Inter** (variável `--font-inter`, subset latin), com fallback `ui-sans-serif, system-ui, sans-serif`. `antialiased` no `<html>`. Sem serifas.

O app usa **escala utilitária do Tailwind**, sem tokens de tipografia. O que existe de fato (contagem de usos):

| Papel | Classes | Observação |
|---|---|---|
| Corpo e UI | `text-sm` (14px), 93 usos | tamanho dominante: linhas, inputs, botões, nav |
| Metadados | `text-xs` (12px), 62 | datas, projetos, contagens, rótulos de gráfico |
| Título de página | `text-xl font-semibold` (20px/600), 15 | todos os `<h1>` ("Perfil", "Kanban", "Hoje") |
| Rótulo de seção | `text-sm font-medium uppercase tracking-wider` + `on-surface-variant` | "Metas", "Performance — últimas 6 semanas", "Estatísticas" |
| Valor de estatística | `text-2xl font-bold tabular-nums` (24px/700) | `StatCard` do perfil |
| Título de celebração | `text-2xl font-bold` | `CelebrationModal` |
| Número de nível | `text-5xl font-extrabold tabular-nums` (48px/800) | só no Level Up |
| Micro | `text-[10px]` pill de status, `text-[9px]` inicial de avatar e contador de notificação | fora de qualquer escala |
| Pesos | `font-medium` 48, `font-semibold` 19, `font-bold` 11, `font-extrabold` 1 | 400 é implícito |

`tabular-nums` aparece 7 vezes (XP, nível, contagens, valores do gráfico). `leading-none` 8, `leading-snug` 3.

## Layout

**Estrutura autenticada** (`src/app/(app)/layout.tsx`): `flex h-screen overflow-hidden bg-background`, com três regiões:

- **Sidebar** à esquerda, `bg-surface border-r border-border`. Largura `w-56` (224px) expandida e `w-16` (64px) recolhida, `transition-[width] duration-300 ease-in-out`. O estado fica em `localStorage["ascend:sidebar-collapsed"]`. Cabeçalho com logo (horizontal, `h-10`, ou quadrada, `h-8 w-8` quando recolhida) e botão `PanelLeftClose/Open`. Recolhida: ícones centralizados, rótulos com `max-w-0 opacity-0`, lista de projetos escondida, `title` como tooltip.
- **TopBar**: `h-12` (48px), `bg-surface border-b border-border`, `px-4 gap-3`. Da esquerda para a direita: espaço flexível, `XpBar`, `LevelBadge`, sino de notificações.
- **Conteúdo**: `<main className="flex-1 overflow-y-auto p-6">` (24px de padding). Páginas de leitura se limitam em largura (perfil: `max-w-lg`, 512px, `space-y-8`); kanban e calendário ocupam a largura toda.

**Ritmo de espaçamento** (escala Tailwind sobre base 4px), medido nos componentes:

- Entre linhas de tarefa: sem gap; o respiro vem do `py-2.5` da própria linha.
- Dentro de cartão: `p-4` (GoalCard, StatCard) ou `p-5` (nível, rank, gráficos); `gap-3` ou `gap-1` entre filhos.
- Entre blocos de uma página: `space-y-8` (perfil) e `mb-4`/`mb-6` entre cabeçalho e conteúdo.
- Entre itens de nav: `space-y-1`; padding interno `px-3 py-2`, `gap-2.5` entre ícone e rótulo.

**Grids**: kanban em `grid grid-cols-4 gap-4` (sem breakpoint responsivo); estatísticas do perfil em `grid-cols-2 gap-3`; calendário em grade de 7 colunas com bordas `border-border`.

**Camadas**: toast de XP `z-40`; diálogos, Level Up e celebração `z-50`.

## Elevation & Depth

A hierarquia vem de **tom**, em três degraus: `background` → `surface` → `surface-raised`. Os saltos são pequenos (razão 1,11 e 1,13:1), então as bordas `border-border` fazem boa parte do trabalho de separação.

Sombras só existem em camadas flutuantes, todas do padrão do Tailwind:

| Elemento | Tratamento |
|---|---|
| Diálogo | `bg-surface-raised border border-border rounded-lg shadow-xl`; véu `bg-black/60` |
| Card do login | `bg-surface/60 backdrop-blur-xl border border-border rounded-xl shadow-2xl` (vidro fosco sobre o fundo animado) |
| Tooltip do gráfico semanal | `bg-surface-raised border border-border rounded-lg shadow-lg` |
| Level Up | `bg-background/80 backdrop-blur-sm` em tela cheia |
| Celebração | véu `rgba(0,0,0,.55)` + `backdrop-filter: blur(6px)` |

**Glow** (a única "luz" do sistema) é feito com `box-shadow` inline, sempre na cor do accent ou do primary:

- Barra de XP e barra de meta concluída: `0 0 6px 1px rgba(45,212,191,.5)`.
- Toast de XP: `0 0 16px 2px rgba(45,212,191,.2)`.
- Level Up: `0 0 60px 20px rgba(45,212,191,.25)`; ícone `0 0 30px 8px rgba(45,212,191,.3)`.
- Celebração: `0 0 80px 24px rgba(cor,.18)` + realce interno `inset 0 1px 0 rgba(255,255,255,.06)`; cor = ciano no Level Up, violeta nas metas.
- Hover da navegação: ponto de luz que segue o cursor (ver Components).

## Shapes

O projeto **redefine** os raios do Tailwind em `globals.css`, então `rounded-md` não tem o valor padrão. Valores efetivos (confirmados compilando o tema):

| Classe | Valor | Usos | Onde |
|---|---|---|---|
| `rounded` | 4px (padrão do Tailwind, sem token) | 10 | botões de ícone pequenos, checkbox |
| `rounded-sm` | 8px | 1 | topo das barras do gráfico (`rounded-t-sm`) |
| `rounded-md` | **12px** | **52** | botões, inputs, linhas de tarefa, itens de nav, cartão kanban |
| `rounded-lg` | 16px | 9 | diálogo, coluna kanban, seletor de membro, tooltip |
| `rounded-xl` | **20px** | 15 | cartões do perfil, card do login |
| `rounded-2xl` | 16px (padrão do Tailwind, **não** sobrescrito) | 2 | modal de celebração e Level Up |
| `rounded-full` | 9999px | 39 | chips, avatares, pill de status, barra de XP, badge de nível |

Atenção: `rounded-2xl` (16px) ficou **menor** que `rounded-xl` (20px). Provavelmente não era a intenção.

## Motion

| Efeito | Especificação |
|---|---|
| Transição padrão | `transition-colors` em 55 elementos (150ms, `cubic-bezier(.4,0,.2,1)` do Tailwind) |
| Largura da sidebar | 300ms `ease-in-out`; rótulos da nav somem em 200ms (`max-w` + `opacity`) |
| Barra de XP / meta | `transition-all duration-500` |
| Toast de XP | `.toast-enter`: sobe 8px com fade, 0,3s `ease-out`; some após 2,5s; canto inferior direito |
| Celebração | `.celebration-enter`: escala .82→1, 0,35s `cubic-bezier(.34,1.56,.64,1)` (leve overshoot); fecha sozinha em 4,5s ou ao clicar; barra de progresso de 2px que esvazia linearmente |
| Level Up (overlay) | fecha sozinho em 4s |
| Skeleton | `animate-pulse` sobre `bg-surface` / `bg-surface-raised` (7 usos) |
| Ações da linha de tarefa | `opacity-0 group-hover:opacity-100` |
| Foco | `:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; border-radius: 4px }` global |

`prefers-reduced-motion` só é tratado no fundo animado do login (`GhostFibers.tsx`). Transições, toast, celebração e Level Up ignoram a preferência.

## Components

### Navegação (`NavItem`) — o hover que se quer preservar

Item: `rounded-md text-sm px-3 py-2 gap-2.5`, ícone `w-4 h-4` (lucide).

- **Normal:** `text-on-surface-variant`.
- **Hover:** texto vai a `on-surface` e o fundo a `surface-raised`. Soma-se o **spotlight**: um círculo de 96px com `radial-gradient(circle, rgba(124,92,252,.35), transparent 70%)`, `blur-md`, que **segue o cursor** (hook `useSpotlight` grava `left/top` a partir do `mousemove`) e aparece com `opacity` em 300ms via `group-hover`. O item precisa de `group relative overflow-hidden`.
- **Ativo:** `bg-primary text-on-primary font-medium`, sólido, **sem glow e sem spotlight**.
- **Recolhido:** só o ícone, centralizado (`px-2 py-2`).

### Botões

- **Primário:** `bg-primary text-on-primary rounded-md text-sm font-medium hover:bg-primary-hover transition-colors`. Duas medidas: `px-3 py-1.5` (barra de página, ex.: "Nova tarefa" com ícone `Plus`) e `px-4 py-2` (formulários e login, este em largura total). Desabilitado: `disabled:opacity-50` (+ `cursor-not-allowed` no formulário de tarefa).
- **Ícone:** `p-1` / `p-1.5 rounded` ou `rounded-md`, `text-on-surface-variant hover:text-on-surface hover:bg-surface-raised` (ou `hover:bg-surface` dentro de linha).
- **Destrutivo:** ícone de lixeira vira `hover:text-error`; confirmação inline "Excluir?" em `bg-error/10 text-error hover:bg-error/20`.
- **Link/texto:** `text-primary hover:text-primary-hover` (ErrorState) ou `text-on-surface-variant hover:text-on-surface` (alternar entrar/criar conta).
- Não existe botão secundário preenchido nem variante "ghost" nomeada.

### Inputs

`w-full px-3 py-2 bg-surface border border-border rounded-md text-sm text-on-surface placeholder:text-on-surface-variant`. **Foco inconsistente:** o formulário de tarefa usa `focus:outline-none focus:border-primary`; o de login usa `focus:ring-2 focus:ring-primary`. Placeholder em `on-surface-variant`. Rótulo: `text-sm font-medium text-on-surface mb-1`.

### Cartão

`bg-surface rounded-xl p-4` (meta, estatística) ou `p-5` (nível, rank, gráficos). Sem borda e sem sombra; separado do fundo só pelo tom. Cabeçalho de seção acima do cartão em rótulo uppercase (ver Typography).

### Linha de tarefa (`TaskRow`)

`flex items-start gap-3 px-3 py-2.5 rounded-md hover:bg-surface-raised group`.

- **Checkbox:** 16×16, `rounded`, `border-border` → `hover:border-primary`; concluída: `bg-success border-success` com check em `text-background`.
- **Título:** `text-sm text-on-surface`, `hover:underline`; concluída: `text-on-surface-variant line-through`.
- **Prioridade:** ícone `Flag` 12px na cor do mapa de prioridade, antes do título.
- **Metadados (linha abaixo, `text-xs`):** pill de status (10px/500, `rounded-full`, fundo `cor22`), bolinha + nome do projeto, ícone `Repeat2` + "Diária/Semanal/Mensal", avatar de 16px, data. Data vencida em `text-warning`; de hoje em `on-surface`; demais em `on-surface-variant`.
- **Ações** (editar, duplicar, excluir): invisíveis até o hover da linha.

### Kanban

- **Coluna:** `rounded-lg border border-border bg-surface/50`; arrastando por cima: `border-primary bg-primary/5`. Cabeçalho com título `text-sm font-medium` e contador em pill `bg-surface-raised text-xs`. 4 colunas: A Fazer, Fazendo, Aguardando Retorno/Aprovação, Concluído (só últimos 14 dias).
- **Cartão:** `rounded-md border border-border bg-background hover:border-primary/50 p-2.5`, `cursor-grab`, `opacity-40` enquanto arrasta, **borda esquerda de 3px na cor do projeto**. Título `text-sm leading-snug`; rodapé com projeto, data e avatar (`ml-auto`).
- **Vazio:** `EmptyState` (`py-12`, mensagem `text-sm on-surface`, descrição `text-xs on-surface-variant`). Carregando: 3 blocos `h-16 bg-surface-raised animate-pulse`.

### Filtro de responsável / chips

Pílula `rounded-full text-xs font-medium`. "Todos" ativo: `bg-primary text-on-primary`; inativo: `bg-surface-raised text-on-surface-variant`. Membro: borda e texto na cor do usuário quando selecionado, com fundo `cor22`.

### Diálogo

Véu `bg-black/60`, painel `max-w-md` (ou `max-w-xl`) `max-h-[88vh]`, `bg-surface-raised border border-border rounded-lg shadow-xl`, cabeçalho `p-6 pb-4` com título `text-base font-semibold` e botão fechar `X`, corpo rolável `px-6 pb-6`. Fecha com `Esc` ou clique no véu; foco vai ao painel ao abrir (`role="dialog"`, `aria-modal`).

### Barra de XP e badge de nível

- **XpBar:** trilho `h-1.5 rounded-full bg-surface-raised`; preenchimento `bg-accent` com glow, 500ms; ao lado `text-xs on-surface-variant tabular-nums` (formato "0/150 XP").
- **LevelBadge:** círculo 28px `bg-accent`, número `text-xs font-bold tabular-nums` em `#08231F`.
- **Rank** (`levelBadge.ts`): Recruta (níveis 1–5), Aventureiro (6–10), Guardião (11–15), Veterano (16–20). Ilustração SVG de 64px ao lado da barra e de 100px no cartão "Rank atual".

### Perfil

`GoalCard`: rótulo `text-sm on-surface-variant`, contagem em pill (`text-xs font-medium`), barra de 6px em `accent`. Meta atingida: pill vira `text-accent` com fundo `rgba(45,212,191,.12)`, texto "Concluída" e a barra ganha glow. `StatCard`: valor `text-2xl font-bold tabular-nums`, rótulo `text-xs on-surface-variant`. Gráfico semanal: barras empilhadas na cor de cada projeto (altura máx. 120px, topo `rounded-t-sm`), tooltip no hover, rótulo da semana + total `tabular-nums` embaixo. Semana sem tarefas vira uma linha de 2px `bg-border` a 40%.

### Login

Tela cheia `bg-background` com o fundo animado `GhostFibers` (30fps, `dpr 0.75`) e um card central `max-w-sm`, `rounded-xl`, vidro fosco, `p-8`, com logo horizontal `h-9`, slogan `text-sm on-surface-variant` e o formulário.

### Notificações

Sino `Bell` 16px; contador em círculo 16px `bg-primary text-on-primary text-[9px] font-bold`, mostra "9+" acima de 9. O painel abre ancorado ao sino e fecha com clique fora.

## Gamification moments

Em ordem de intensidade; todos usam ciano ou violeta com glow, e cada um tem forma e duração próprias:

1. **XP na barra** — contínuo, discreto; preenchimento anima em 500ms.
2. **Toast de XP** — pílula no canto inferior direito, ciano (`color #2DD4BF`, fundo `.12`, borda `.35`), 2,5s, sem interação.
3. **Celebração de meta** (diária 🎯, semanal 🏆, mensal 🏆) — modal central com blur, **violeta**, ícone em círculo com glow, 4,5s ou clique.
4. **Level Up** — celebração ⚡ em **ciano**, com o novo nível em 48px/800; e o `LevelUpOverlay` de tela cheia (4s).

Os ícones dessas telas são **emojis nativos**, enquanto o resto do app usa lucide; o resultado muda conforme o sistema operacional.

## Do's and Don'ts (como o código se comporta)

**Do:** reservar o ciano ao progresso (XP, nível, meta concluída). **Do:** separar camadas por tom + borda fina, sem sombra pesada. **Do:** manter `on-surface-variant` como texto de apoio padrão. **Do:** usar `tabular-nums` em todo número que atualiza. **Do:** tratar tarefa vencida como `warning`.

**Don't:** usar vermelho para tarefa vencida. **Don't:** espalhar glow fora dos momentos de ganho. **Don't:** criar tema claro (o app inteiro assume fundo escuro e texto claro; vários hex e `rgba` embutidos quebrariam).

## Divergências do spec original (`docs/design.md`)

| Tema | Spec original | Código atual |
|---|---|---|
| Altura de botão/input | 44px, padding `12px 20px` | ≈32–38px; botões `px-3 py-1.5` ou `px-4 py-2`, texto 14px |
| Tipografia de botão | `h3` 16px/600 | 14px/500 |
| Escala tipográfica | display 32 / h1 24 / h2 20 / h3 16 | não existe escala; títulos de página são 20px/600 (= "h2" do spec); sem 32px; 16px só no título do diálogo |
| Fundo do input | `surface-raised` | `surface` |
| Raio do input | `sm` (8px) | `md` (12px) |
| Foco do input | borda `accent` | borda `primary` (tarefa) ou anel `primary` (login) |
| Raio do cartão / padding | `lg` 16px / 24px | `xl` 20px / 16–20px |
| Item de nav ativo | fundo `primary` **+ glow sutil** | sólido, sem glow |
| Hover de nav | não especificado | fundo `surface-raised` + spotlight violeta que segue o cursor |
| Linha de tarefa | `surface` com raio `md` | transparente, `surface-raised` só no hover |
| Chip | `surface-raised`, `caption`, 4×10px | existem pills de 3 famílias (filtro, contador, status) com padding próprio |
| Barra de XP | 8px | 6px |
| Badge de nível | pílula `padding 6×12` | círculo de 28px |
| Level Up | "nunca um modal que trave o fluxo" | existem `LevelUpOverlay` (tela cheia) e `CelebrationModal` (central, com blur), ambos auto-dispensáveis |
| Contraste | "todo texto atinge AA" | não vale para o botão primário, `text-primary` e opacidades de `on-surface-variant` |
| Itens que o spec não cobre | — | sidebar recolhível, rank por nível com ilustrações, cor por usuário e por projeto, kanban com arraste, calendário, fundo animado do login |

## Pontos de atenção para o overhaul

Em ordem de impacto sobre o trabalho:

1. **Tokens não cobrem tudo.** Para o overhaul valer em todo o app, alterar `:root` em `globals.css` **e** substituir hex/`rgba` soltos (tabela "Cores fora do sistema de tokens"), os mapas de `taskStatus.ts`, `nlpPriority.ts`, `userColor.ts`, o `ProjectForm.tsx` e os parâmetros do `GhostFibers`.
2. **Criar tokens que faltam:** canal RGB do accent e do primary (para `rgba`/`color-mix`), cores de status/prioridade como variáveis, um token para o véu de overlay, e tokens de tipografia (hoje tudo é utilitário solto).
3. **Assets com cor embutida:** `logo-*.svg` (lilás da marca, ~147 KB cada) e os 4 `badges/*.svg` precisam ser refeitos ou recoloridos manualmente; não respondem a CSS.
4. **Contraste do primário:** com `#7C5CFC`, texto branco fica em 4,38:1 e no hover em 3,33:1. Ao trocar o violeta, vale escolher um tom que passe de 4,5:1 com `on-primary` (ou usar texto escuro).
5. **Hierarquia de superfícies fraca:** `background`/`surface`/`surface-raised` diferem 1,1:1 e a borda 1,3:1. Aumentar o passo entre os três tons (ou reforçar a borda) melhora leitura sem exigir sombra.
6. **Paleta de dados colidindo com as semânticas:** reservar as cores de estado (verde, âmbar, azul, vermelho) fora das paletas de usuário e projeto evitaria ambiguidade.
7. **Avatar:** definir cor de texto por luminância do fundo em vez de branco fixo (8 das 10 cores falham).
8. **Consistência de formas:** `rounded-2xl` < `rounded-xl`; botão/input a 12px enquanto cartões a 20px. Decidir uma escala de raio e aplicá-la nos três tamanhos de controle.
9. **Estados de foco:** padronizar entre `border-primary` e `ring-2` e definir um estilo único para todos os campos.
10. **Emoji nas celebrações** vs. ícones lucide no resto; `prefers-reduced-motion` ignorado fora do fundo do login; kanban sem layout responsivo (`grid-cols-4` fixo).

## Mapa de arquivos

| O que mudar | Onde |
|---|---|
| Tokens de cor, raio, fonte, foco, scrollbar, animações base | `src/app/globals.css` |
| Fonte | `src/app/layout.tsx` (`Inter`) |
| Estrutura (sidebar + topbar + conteúdo) | `src/app/(app)/layout.tsx`, `components/layout/Sidebar.tsx`, `NavItem.tsx`, `TopBar.tsx` |
| Hover/spotlight da navegação | `components/ui/SpotlightOverlay.tsx`, `lib/useSpotlight.ts` |
| Cores de status e prioridade | `lib/taskStatus.ts`, `lib/nlpPriority.ts` |
| Cores de usuário / projeto | `lib/userColor.ts`, `components/projects/ProjectForm.tsx` |
| Tarefas | `components/tasks/TaskRow.tsx`, `KanbanCard.tsx`, `TaskForm.tsx`, `AssigneeFilter.tsx` |
| Gamificação | `components/game/XpBar.tsx`, `LevelBadge.tsx`, `XpToast.tsx`, `LevelUpOverlay.tsx`, `CelebrationModal.tsx`, `WeeklyChart.tsx`, `PieChart.tsx`; ranks em `lib/levelBadge.ts` |
| Perfil | `app/(app)/profile/page.tsx` |
| Login | `app/(auth)/login/page.tsx`, `components/auth/LoginForm.tsx`, `components/backgrounds/GhostFibers.tsx` |
| Diálogo / vazio / erro | `components/ui/Dialog.tsx`, `EmptyState.tsx`, `ErrorState.tsx` |
| Logos e badges | `public/logo-horizontal.svg`, `public/logo-square.svg`, `public/badges/*.svg` |
