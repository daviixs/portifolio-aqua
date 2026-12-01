# Davi Xavier · Portfólio Aqua

Portfólio inspirado no visual **macOS Aqua** (desktop com menubar, janelas e Dock), feito com **Bun + React + Vite + Tailwind CSS**.

## Desenvolvimento

```bash
cd portifolio-aqua
bun install
bun dev
```

## Build

```bash
bun run build
bun run preview
```

## Conteúdo

Edite `src/data/content.ts` para atualizar bio, projetos, experiências, depoimentos e links.

## Estrutura

- `src/App.tsx` — shell do desktop Aqua (janelas, layout, modo área)
- `src/components/` — MenuBar, Dock, Window, ícones, skyline, marquee
- `src/data/content.ts` — bio, stack, projetos, experiências e posts
- `src/i18n/` — PT/EN com detecção de idioma e troca na menubar
- `public/icons/` — ícones Aqua, projetos e logos de tecnologias

## Scripts

| Comando | Descrição |
| --- | --- |
| `bun dev` | servidor de desenvolvimento |
| `bun run build` | build de produção |
| `bun run preview` | preview do build |
| `bun run lint` | oxlint |

## Idiomas

O site detecta o idioma do navegador e oferece troca PT/EN na menubar.
Rotas amigáveis: `/pt-br` e `/en`.

## Destaques

- Desktop Aqua com menubar, janelas arrastáveis e Dock
- Contribution Skyline com contribuições do GitHub
- Seleção retangular ao arrastar na área de trabalho
- Ícones e cursores no estilo Classic Mac OS X

## Deploy

Build estático (`bun run build`). Publique a pasta `dist` em qualquer host estático (Vercel, Netlify, GitHub Pages).
