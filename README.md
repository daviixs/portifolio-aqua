<p align="center">
  <img src="public/icons/imac-128.webp" alt="Portfólio Aqua" width="72" height="72" />
</p>

<h1 align="center">portifolio-aqua</h1>

<p align="center">
  Portfólio open source inspirado no <strong>macOS Aqua</strong> — um desktop clássico no navegador, com janelas, dock, sons e a maçã girando.
</p>

<p align="center">
  <a href="https://davixs.com.br">Site</a> ·
  <a href="https://github.com/daviixs/portifolio-aqua">Código</a> ·
  <a href="https://davixs.com.br/pt-br">PT</a> ·
  <a href="https://davixs.com.br/en">EN</a>
</p>

<p align="center">
  <a href="https://davixs.com.br"><img src="https://img.shields.io/badge/demo-online-3b8ee6?style=flat-square" alt="Demo online" /></a>
  <a href="https://bun.sh"><img src="https://img.shields.io/badge/bun-ready-fbf0df?style=flat-square&logo=bun&logoColor=000" alt="Bun" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/react-19-61dafb?style=flat-square&logo=react&logoColor=000" alt="React" /></a>
  <a href="https://vitejs.dev"><img src="https://img.shields.io/badge/vite-8-646cff?style=flat-square&logo=vite&logoColor=fff" alt="Vite" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/tailwind-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=fff" alt="Tailwind" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT" /></a>
</p>

<p align="center">
  <img src="docs/demo.gif" alt="Demo do Portfólio Aqua" width="900" />
</p>

Portfólio pessoal de [Davi Xavier](https://davixs.com.br) (`@daviixs`): em vez de uma landing genérica com cards, o site simula um **desktop macOS antigo**. Você abre e cai numa área de trabalho com wallpaper Aqua, ícones, menu bar, dock, janelas arrastáveis e até o clássico **Sobre este Mac**.

O conteúdo — projetos, experiência, stack, posts e depoimentos — vive dentro desse ambiente, em português e inglês. O código é aberto: faça o fork, troque os textos e monte o seu.

## Por que este portfólio

- **Personalidade de verdade.** Não é mais um template com hero e grade de projetos. É um desktop pra explorar.
- **Nostalgia com conteúdo real.** O visual Aqua carrega a experiência, mas dentro das janelas estão bio, projetos com GIFs, experiência e links úteis.
- **Detalhes de interface.** Sons do sistema, cursores, boot splash, seleção retangular na área de trabalho e a maçã cromada girando no Sobre este Mac.
- **Fácil de adaptar.** Conteúdo centralizado em `src/data/content.ts` e traduções em `src/i18n/`. Fork, edita e publica.

## Começo rápido

Pré-requisito: [Bun](https://bun.sh).

```sh
git clone https://github.com/daviixs/portifolio-aqua.git
cd portifolio-aqua
bun install
bun dev
```

Abra [http://localhost:5173](http://localhost:5173).

### Build e preview

```sh
bun run build
bun run preview
```

### Deploy

Build estático (`dist/`). Publique em Vercel, Netlify, Cloudflare Pages ou GitHub Pages. Neste repo já existe `vercel.json` com rewrite de SPA para as rotas `/pt-br` e `/en`.

## Stack

| Peça | Tecnologia |
| --- | --- |
| Runtime / pacotes | Bun |
| UI | React 19 |
| Build | Vite 8 |
| Estilo | Tailwind CSS 4 |
| Linguagem | TypeScript |
| 3D / skyline | Three.js |
| Deploy | Vercel (estático) |

## Estrutura

```text
src/
  App.tsx              # shell do desktop Aqua
  components/          # MenuBar, Dock, Window, About This Mac, skyline…
  data/content.ts      # bio, projetos, experiências, posts e links
  i18n/                # PT/EN, detecção de idioma e rotas /pt-br · /en
public/
  icons/               # ícones Aqua, projetos e tech
  gifs/                # previews animados dos projetos
docs/
  demo.gif             # demo usada neste README
```

## Personalize o seu

1. Faça o fork deste repositório.
2. Edite `src/data/content.ts` (nome, bio, projetos, experiência, links).
3. Ajuste textos em `src/i18n/translations.ts` se quiser mudar PT/EN.
4. Troque ícones e GIFs em `public/`.
5. Publique a pasta `dist` no host que preferir.

## Licença

Este projeto está sob a licença [MIT](LICENSE).
