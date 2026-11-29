# Nest Weavers

Website for Nest Weavers, an interior design firm (replaces the static site at https://nestweavers.com).

Astro + Tailwind CSS, deployed as a static site on Cloudflare Pages.

## Getting started
```bash
nvm use        # Node 22.23.5 (see .nvmrc; Astro needs >= 22.23.4)
npm install
npm run dev    # http://localhost:4321
```

## Scripts
`dev`, `build`, `preview`, `check`, `format` – see `package.json`.

## Deploy (Cloudflare Pages)
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main` (the `/admin` editor commits there)
- Environment variables: `NODE_VERSION=22.23.5` (keep in sync with `.nvmrc`), `PUBLIC_WEB3FORMS_KEY` (contact form); secrets `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (editor login)
- CI: `.github/workflows/ci.yml` runs `check` and `build` on every push

## For AI agents
Read `AGENTS.md`. `CLAUDE.md` and `GEMINI.md` import it.
