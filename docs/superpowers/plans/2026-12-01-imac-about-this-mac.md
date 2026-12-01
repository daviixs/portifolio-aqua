# iMac 3D / About This Mac Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Janela “Sobre este Mac” com iMac girável (arrastar) e ficha divertida (stack, anos, FATEC), no espírito do Célio.

**Architecture:** Nova `WindowId` `mac`. Componente `AboutThisMac` com palco 3D. Usar **Three.js** (npm) carregado só quando a janela abre (lazy `import()`), espelhando o lazy-load do Célio (`import("./3d/mac.js")` ao abrir `#mac`). Modelo: textura do `imac-256.webp` já no projeto aplicada a um mesh simples (caixa/plano com espessura) + orbit por pointer drag — sem copiar GLTF/OBJ do site do Célio. Fallback: imagem estática se WebGL falhar ou `prefers-reduced-motion`.

**Tech Stack:** `three`, React 19, CSS classes `.mac` / `.mac-palco` (já existem no CSS de referência Célio; portar para `index.css`).

**Spec:** Pedido do usuário — iMac 3D / About This Mac igual ao Célio, com specs “falsas” divertidas.

## Global Constraints

- Não redistribuir assets 3D do domínio `devcelio.page` (IP de terceiros).
- Lazy-load Three só em desktop mode + janela `mac` aberta.
- Janela ~400px de largura (`LAYOUT.mac = { x: 36, y: 10, w: '400px' }`).
- Copy PT/EN via `translations.ts`.
- `html:not(.area) #mac` pode permanecer oculto ou mostrar versão estática sem canvas (Célio esconde `#mac` fora de area).

## Review Focus

- Abrir `mac` sem WebGL: mostra `<img>` do iMac, sem crash.
- Arrastar o canvas não inicia drag da janela (pointer events só no palco; título continua movendo a Window).
- Fechar a janela dispose renderer/`cancelAnimationFrame` (sem leak).
- Bundle: Three não entra no chunk inicial (`React.lazy` / dynamic import).
- Reduced motion: sem auto-spin; drag ainda pode funcionar ou cair no fallback estático.

---

### Task 1: WindowId + shell da janela

**Files:**
- Modify: `src/data/content.ts` — `WindowId` += `'mac'`; **não** colocar no `dockItems` (Célio abre via menu/gesto; nós: menubar Apple → “Sobre este Mac” + ícone desktop opcional)
- Modify: `src/App.tsx` — `ALL_WINDOWS`, `LAYOUT`, `<Window id="mac" …>`
- Modify: `src/i18n/translations.ts` — títulos e strings da ficha
- Modify: `src/components/MenuBar.tsx` — item “Sobre este Mac…”

**Interfaces:**
- Produces: `WindowId` inclui `'mac'`; `t.mac = { title, hint, name, version, specs: {label,value}[], copyright }`

Specs fixas (divertidas):

| PT label | value |
| --- | --- |
| Processador | Full Stack · Node + React Native |
| Memória | ~2 anos de XP |
| Disco | ADS · FATEC Franca |
| Gráficos | Tailwind Aqua GPU |
| Feito com | Bun, React, Vite |

- [ ] **Step 1: Adicionar id + LAYOUT + Window vazia com placeholder img**

- [ ] **Step 2: i18n PT/EN + item de menu**

- [ ] **Step 3: Commit**

```bash
git add src/data/content.ts src/App.tsx src/i18n/translations.ts src/components/MenuBar.tsx
git commit -m "feat: add About This Mac window shell"
```

---

### Task 2: CSS do palco Mac

**Files:**
- Modify: `src/index.css` — portar `.mac`, `.mac-palco`, `.mac-dica`, `.mac-nome`, `.mac-versao`, `.mac-c`, regra `html:not(.area) #mac`

**Interfaces:**
- Produces: estilos alinhados ao Aqua existente

- [ ] **Step 1: Colar/adaptar regras sem conflitar com `.ficha-mac` já usada em Sobre**

- [ ] **Step 2: Commit**

```bash
git add src/index.css
git commit -m "style: add About This Mac layout"
```

---

### Task 3: Componente 3D lazy

**Files:**
- Create: `src/components/AboutThisMac.tsx`
- Create: `src/components/ImacStage.tsx` (canvas Three + fallback)
- Modify: `package.json` — `bun add three` + `@types/three` se necessário
- Modify: `src/App.tsx` — conteúdo da Window `mac` usa `<AboutThisMac />`

**Interfaces:**
- Produces:

```tsx
export function AboutThisMac(): JSX.Element
// Internals:
function ImacStage({ reducedMotion }: { reducedMotion: boolean }): JSX.Element
```

- Consumes: `/icons/imac-256.webp`, strings `t.mac`

- [ ] **Step 1: `bun add three` (e types)**

- [ ] **Step 2: `ImacStage` — dynamic import `three`, scene, luz, mesh com textura, drag yaw/pitch com damping**

- [ ] **Step 3: Cleanup no unmount (`renderer.dispose`, `geometry.dispose`, `material.dispose`)**

- [ ] **Step 4: `AboutThisMac` monta palco + dica + nome `daviixs` + versão + `dl.ficha-mac` + ©**

- [ ] **Step 5: Smoke: abrir via menu, girar, fechar, reabrir**

- [ ] **Step 6: Commit**

```bash
git add package.json bun.lock src/components/AboutThisMac.tsx src/components/ImacStage.tsx src/App.tsx
git commit -m "feat: add draggable Three.js iMac stage"
```

---

## Execution handoff

Plan saved to `docs/superpowers/plans/2026-12-01-imac-about-this-mac.md`.
