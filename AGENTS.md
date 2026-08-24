# Rip N Ship Guide Repository

This repository is the public player guide and GitHub Pages site. It must remain completely separate from the Rip N Ship game source repositories.

## Public-only boundary

- Never copy game source code, Electron code, build outputs, save files, Steam credentials, API keys, unpublished design documents, or private logs into this repository.
- Only include player-facing documentation and curated images that are intentionally safe to publish.
- Explain behavior in plain language. Do not paste implementation details from the game source.
- Use original, licensed, or developer-approved artwork and screenshots.
- Verify the production site with `npm run docs:build` before pushing.

## Deployment

The `main` branch deploys through `.github/workflows/deploy-pages.yml` to GitHub Pages.

## Structure

- `docs/` contains public guide pages.
- `docs/public/images/` contains public images used by the guide.
- `docs/.vitepress/` contains site configuration and theme styling.
