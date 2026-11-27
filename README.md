# Rohan Gadade — Portfolio

Cinematic, animated developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying Live

### Option 1: GitHub Pages (Recommended)
This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml` and uses `base: './'` in `vite.config.js` so it works cleanly on `https://rohan2-4.github.io/Mywebsite` (or any repository name).

1. Create or open your GitHub repository (e.g. `Mywebsite`).
2. Push this project to the `main` branch.
3. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.

### Option 2: Netlify / Vercel / Render (Static Site)
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
