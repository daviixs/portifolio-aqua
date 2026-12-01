# Project Previews Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Na janela Projetos, cada projeto mostra um preview visual (imagem/GIF) acima do texto, com moldura Aqua; assets vêm de arquivos que o Davi fornece.

**Architecture:** Estender `Project` com `preview?: string`. Arquivos em `public/previews/<slug>.{webp,png,jpg,gif}`. A lista em `App.tsx` renderiza um bloco `.proj-preview` quando houver `preview`; sem arquivo, mantém só o ícone atual (nenhuma captura automática).

**Tech Stack:** React 19, CSS em `index.css`, assets estáticos no Vite `public/`.

**Spec:** Pedido do usuário — previews na janela Projetos; origem dos assets = arquivos enviados (opção 2).

## Global Constraints

- Não capturar URLs live nem gerar screenshots na implementação.
- Sem iframe de sites externos.
- `prefers-reduced-motion: reduce` → GIFs param no primeiro frame (`img`, não `<video>` autoplay).
- i18n: caminho do preview fica em `content.ts` / `projects` (não traduzir URL).
- Manter layout Aqua existente; não virar grid de cards estilo dashboard.

## Review Focus

- Projeto sem `preview` continua renderizando como hoje (ícone + texto + links).
- Imagem quebrada (404) não estoura layout — `onError` esconde o frame.
- Preview largo não força overflow horizontal da janela (~640px).
- GIF grande: lazy `loading="lazy"` + `decoding="async"`.
- Mobile (fora de `html.area`): preview ainda aparece na lista empilhada.

---

### Task 1: Modelo de dados + pasta de assets

**Files:**
- Modify: `src/data/content.ts` (`Project` type + campo opcional por projeto)
- Create: `public/previews/.gitkeep`
- Create: `public/previews/README.md` (convenção de nomes para o Davi dropar arquivos)

**Interfaces:**
- Produces: `Project.preview?: string` — URL pública tipo `/previews/grid360.webp`
- Produces: slugs sugeridos: `grid360`, `foucusly`, `connectmouse`, `bio4dev`, `amigooculto`, `calendario`, `chatit`, `guardazap`

- [ ] **Step 1: Estender o tipo**

```ts
export type Project = {
  // ...existing
  preview?: string
}
```

- [ ] **Step 2: Criar `public/previews/` com README listando nome de arquivo por projeto**

- [ ] **Step 3: Não preencher `preview` ainda** (exceto se o usuário já tiver dropado arquivos nesta sessão)

- [ ] **Step 4: Commit**

```bash
git add src/data/content.ts public/previews
git commit -m "feat: add optional project preview asset slots"
```

---

### Task 2: UI do preview na lista de projetos

**Files:**
- Modify: `src/App.tsx` (bloco da `Window` `projetos`, ~L252–321)
- Modify: `src/index.css` (regras `.proj-preview`, ajustar `.lista-projetos li`)
- Modify: `src/i18n/translations.ts` só se a estrutura de `projects.items` precisar espelhar `preview` a partir de `content.ts`

**Interfaces:**
- Consumes: `project.preview?: string`, `project.icon`, `project.name`
- Produces: markup

```tsx
{project.preview ? (
  <div className="proj-preview">
    <img src={project.preview} alt={`Preview de ${project.name}`} loading="lazy" decoding="async" />
  </div>
) : null}
```

- [ ] **Step 1: Reestruturar cada `<li>` para stack vertical: preview (opcional) → linha ícone+texto → links**

- [ ] **Step 2: CSS Aqua**

```css
.proj-preview {
  grid-column: 1 / -1; /* se o li for grid */
  border: 1px solid #8e8e8e;
  border-radius: 4px;
  overflow: hidden;
  background: #2a2a2a;
  box-shadow: var(--sombra-cartao);
}
.proj-preview img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}
```

- [ ] **Step 3: `onError` no img remove/esconde `.proj-preview`**

- [ ] **Step 4: Verificar visualmente em desktop (`html.area`) e mobile**

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/index.css src/i18n/translations.ts
git commit -m "feat: render Aqua project preview frames"
```

---

### Task 3: Plug-in dos arquivos do usuário

**Files:**
- Create: `public/previews/*` (arquivos que o Davi enviar)
- Modify: `src/data/content.ts` — setar `preview: '/previews/<slug>.ext'` em cada projeto correspondente

**Interfaces:**
- Consumes: arquivos enviados na conversa / pasta Downloads
- Produces: paths finais no `Project.preview`

- [ ] **Step 1: Copiar arquivos recebidos para `public/previews/` com slugs estáveis**

- [ ] **Step 2: Ligar cada path em `content.ts` e espelhar em `translations.ts` se os items i18n forem cópia local**

- [ ] **Step 3: Smoke: abrir `#projetos`, confirmar 8 (ou N) previews sem layout quebrado**

- [ ] **Step 4: Commit**

```bash
git add public/previews src/data/content.ts src/i18n/translations.ts
git commit -m "content: wire project preview images"
```

---

## Execution handoff

Plan saved to `docs/superpowers/plans/2026-12-01-project-previews.md`.

**Blocked until:** Davi enviar os arquivos de preview (Task 3). Tasks 1–2 podem rodar antes.
