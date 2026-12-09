# First Queensland Media

Coming-soon site for [firstqld.media](https://firstqld.media): `index.html`, `privacy.html`, `styles.css`, `main.js`, and `assets/`. Plain static files, no build.

Served by [Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/). `wrangler.jsonc` sets `assets.directory` to the repository root and does not define a Worker script. `.assetsignore` publishes only the site files.

```bash
npx wrangler deploy --dry-run
npx wrangler deploy
```
