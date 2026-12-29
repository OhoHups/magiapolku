# Magiapolku

Magiapolku is a Finnish Tarot and Lenormand learning site built with React,
TypeScript, and Vite. It is a static frontend and does not currently require a
server or database.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local address when the development server starts.

## Build

```sh
npm run build
npm run serve
```

The production site is written to `dist/`. The build also creates `dist/404.html`
so direct links to app routes can fall back to the single-page app on static
hosts such as GitHub Pages.

## Hosting path

The app supports hosting at the domain root or under a repository path. Set
`VITE_BASE_PATH` when building a GitHub Pages project site, using the repository
name as the path:

```powershell
$env:VITE_BASE_PATH = "/repository-name/"
npm run build
```

For local development and root-domain hosting, the default path is `/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it
when changes are pushed to `main`. The deployment includes `public/CNAME` for
the custom domain `magiapolku.net`. In the repository's **Settings → Pages**,
set **Source** to **GitHub Actions** and **Custom domain** to `magiapolku.net`.

Configure the domain's DNS records with the domain provider, then enable
**Enforce HTTPS** in the Pages settings once GitHub verifies the domain.
