# Velltron Automotive Engineering Group

Static corporate website built with React, TypeScript, Vite, and Tailwind CSS.
All enquiries and bookings run locally in the browser and send directly to WhatsApp **+256 707 989 994** (`wa.me/256707989994`) with zero backend servers, databases, or paid APIs.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The static output is generated inside `dist/` and works on any free static host without a billing card:

- **GitHub Pages**: Push to the `main` branch, then open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (uses `.github/workflows/deploy.yml`).
- **Cloudflare Pages / Netlify / Vercel**: Connect your GitHub repository with build command `npm run build` and output directory `dist`.
