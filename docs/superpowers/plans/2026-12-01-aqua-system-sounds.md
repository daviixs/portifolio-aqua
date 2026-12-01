# Aqua System Sounds Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tocar sons curtos estilo Aqua ao clicar no Dock, abrir/fechar janela e num “erro” leve — sem samples copyrightados da Apple.

**Architecture:** Módulo `src/audio/systemSounds.ts` sintetiza beeps via Web Audio API (osciladores + envelope). Hook/`playSound(name)` com mute persistido em `localStorage`. Disparar a partir de `Dock`, `openWindow`/`closeWindow` em `App.tsx`, e um caminho de erro (ex.: lixeira ou ação inválida). Respeitar `prefers-reduced-motion` **não** silencia áudio; silenciar via `prefers-reduced-transparency` não existe — usar mute manual + primeira interação (gesture) para desbloquear AudioContext.

**Tech Stack:** Web Audio API nativa, React, `localStorage`.

**Spec:** Pedido do usuário — som Aqua no Dock / abrir-fechar / erro leve.

## Global Constraints

- Não embutir WAVs/AIFFs oficiais do macOS (copyright Apple).
- Sons ≤ 250ms, volume baixo (~0.08–0.15 gain).
- Mute default: off (sons ligados), com toggle na menubar (menu Áudio ou item em Apple menu).
- Só tocar após um user gesture (browser autoplay policy): lazy-resume `AudioContext` no primeiro clique.
- Sem dependência npm de áudio.

## Review Focus

- Primeiro clique no Dock não falha se o context ainda estiver `suspended` — resume então toca.
- Mute em `localStorage` sobrevive reload.
- Abrir a mesma janela já aberta não spam de “open” (só focus silencioso ou som mais curto `tick`).
- Fechar última janela ainda toca `close`.
- Abas em background: não enfileirar sons (ignorar se `document.hidden`).

---

### Task 1: Engine de sons

**Files:**
- Create: `src/audio/systemSounds.ts`

**Interfaces:**
- Produces:

```ts
export type SystemSound = 'dock' | 'open' | 'close' | 'error' | 'tick'

export function unlockAudio(): Promise<void>
export function playSound(name: SystemSound): void
export function setMuted(muted: boolean): void
export function isMuted(): boolean
```

- [ ] **Step 1: Implementar singleton `AudioContext` + `unlockAudio`**

- [ ] **Step 2: Mapear cada `SystemSound` para frequência/duração/tipo de onda**

| name | vibe |
| --- | --- |
| `dock` | click seco ~800Hz, 40ms |
| `open` | up-sweep curto 400→900Hz |
| `close` | down-sweep 700→300Hz |
| `error` | dois tons baixos (sossego Aqua alert) |
| `tick` | noise/click mínimo |

- [ ] **Step 3: `playSound` no-op se muted ou `document.hidden`**

- [ ] **Step 4: Commit**

```bash
git add src/audio/systemSounds.ts
git commit -m "feat: add Web Audio Aqua system sound engine"
```

---

### Task 2: Wire nos handlers da UI

**Files:**
- Modify: `src/App.tsx` (`openWindow`, `closeWindow`)
- Modify: `src/components/Dock.tsx` (`handleOpen` + clique lixeira → `error` ou `tick`)
- Modify: `src/components/Window.tsx` (botão fechar do semáforo, se fechar por ali)

**Interfaces:**
- Consumes: `playSound`, `unlockAudio`
- Produces: side-effects de áudio nos fluxos existentes

- [ ] **Step 1: No início de qualquer handler de clique de UI, `void unlockAudio()`**

- [ ] **Step 2: `openWindow` → se janela já estava em `open`, `tick`; senão `open`**

- [ ] **Step 3: `closeWindow` → `close`**

- [ ] **Step 4: Dock click → `dock` antes de `onOpen` (evitar double-sound: Dock toca `dock`, `openWindow` toca `open` só se acabou de abrir — OK sequential curto)**

- [ ] **Step 5: Lixeira / ação sem efeito → `error`**

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/components/Dock.tsx src/components/Window.tsx
git commit -m "feat: play system sounds on dock and window actions"
```

---

### Task 3: Toggle de mute na menubar

**Files:**
- Modify: `src/components/MenuBar.tsx`
- Modify: `src/i18n/translations.ts` (labels PT/EN: “Som do sistema” / “System sound”)

**Interfaces:**
- Consumes: `isMuted`, `setMuted`, `playSound('tick')`
- Produces: item de menu que alterna mute e mostra check quando ligado

- [ ] **Step 1: Adicionar item no menu Apple (ou menu Editar) com checkmark quando sons estão ON**

- [ ] **Step 2: Persistir com `localStorage` key `aqua-sound-muted`**

- [ ] **Step 3: Smoke manual: mute → cliques silenciosos; unmute → sons voltam**

- [ ] **Step 4: Commit**

```bash
git add src/components/MenuBar.tsx src/i18n/translations.ts src/audio/systemSounds.ts
git commit -m "feat: add menubar toggle for system sounds"
```

---

## Execution handoff

Plan saved to `docs/superpowers/plans/2026-12-01-aqua-system-sounds.md`.
