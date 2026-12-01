# Curriculum Download Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Disponibilizar o PDF do currículo full stack na janela Contato com botão Aqua de download.

**Architecture:** Copiar o PDF anexado para `public/cv/curriculo-davi-xavier-fullstack.pdf`. Expor `profile.cvUrl` em `content.ts`. Na `Window` `contato`, botão `.btn.btn-primary` com `download` + labels i18n.

**Tech Stack:** Asset estático Vite, React, CSS `.btn` existente.

**Spec:** Usuário anexou `curriculo_fullstack_davi_xavier (1).pdf` em  
`/Users/davixavier/.t3/userdata/attachments/8b8263d0-5c4b-4939-ad53-77578e58f7cd-8862695e-39db-417d-8770-07ae2d94dea0-pdf.pdf`.

## Global Constraints

- Nome público estável (sem `(1)` no filename).
- Abrir em nova aba **e** oferecer download (`download` attribute + `target="_blank"` no link secundário, ou um único botão `download`).
- PT: “Baixar currículo (PDF)” / EN: “Download resume (PDF)”.
- Não commitar o PDF de fora do repo sem copiar para `public/cv/`.

## Review Focus

- Link `/cv/curriculo-davi-xavier-fullstack.pdf` retorna 200 no `bun dev`.
- Botão visível em Contato no desktop e mobile.
- Arquivo ~115KB — ok para static host.
- i18n troca o label sem quebrar o `href`.

---

### Task 1: Copiar PDF para public

**Files:**
- Create: `public/cv/curriculo-davi-xavier-fullstack.pdf`
- Modify: `src/data/content.ts` — `profile.cvUrl`

**Interfaces:**
- Produces: `profile.cvUrl = '/cv/curriculo-davi-xavier-fullstack.pdf'`

- [ ] **Step 1: Copiar o attachment**

```bash
mkdir -p public/cv
cp "/Users/davixavier/.t3/userdata/attachments/8b8263d0-5c4b-4939-ad53-77578e58f7cd-8862695e-39db-417d-8770-07ae2d94dea0-pdf.pdf" \
  public/cv/curriculo-davi-xavier-fullstack.pdf
```

- [ ] **Step 2: Adicionar `cvUrl` em `profile`**

- [ ] **Step 3: Commit**

```bash
git add public/cv src/data/content.ts
git commit -m "content: add downloadable fullstack resume PDF"
```

---

### Task 2: Botão na janela Contato

**Files:**
- Modify: `src/App.tsx` (bloco `contato`, ~L430–448)
- Modify: `src/i18n/translations.ts` (`contact.downloadCv`)
- Modify: `src/index.css` só se o grupo de botões precisar de gap extra

**Interfaces:**
- Consumes: `profile.cvUrl`, `t.contact.downloadCv`
- Produces:

```tsx
<a className="btn btn-primary" href={profile.cvUrl} download>
  {t.contact.downloadCv}
</a>
```

- [ ] **Step 1: Strings PT/EN**

- [ ] **Step 2: Inserir botão abaixo do e-mail / ao lado dos socials**

- [ ] **Step 3: Smoke: clique baixa o PDF**

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx src/i18n/translations.ts src/index.css
git commit -m "feat: add resume download button in Contact"
```

---

## Execution handoff

Plan saved to `docs/superpowers/plans/2026-12-01-curriculum-download.md`.
