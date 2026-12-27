# Amarnath Anbalagan — UI/UX Designer Portfolio

Personal UI/UX design portfolio built with **React**, **Vite**, **GSAP**, and **Lenis**, featuring a cinematic curtain intro/outro, case studies (`/projects/e-filing`, `/projects/infera`, `/projects/redbus`), optimized WebP/MP4 media, and build-time static SEO metadata.

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

---

## GitHub Pages Deployment (with Custom Domain)

This repository includes an automated workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that builds and deploys `dist/` to GitHub Pages on every push to `main`.

### 1. Push repository to GitHub

Initialize Git (if not already initialized), commit your files, and push to the `main` branch of your GitHub repository.

### 2. Enable GitHub Pages via GitHub Actions

1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.

### 3. Configure Custom Domain & SEO Variables

1. In **Settings → Secrets and variables → Actions → Variables**, add:
   - `SITE_URL`: Your full production URL with HTTPS and no trailing slash (for example, `https://yourdomain.com`). This populates canonical URLs, `og:url`, `og:image`, `sitemap.xml`, and `robots.txt`.
   - `CUSTOM_DOMAIN`: Your apex or subdomain (for example, `yourdomain.com`). When set, the build writes `dist/CNAME` automatically.
2. In **Settings → Pages → Custom domain**, enter your custom domain and enable **Enforce HTTPS** once DNS propagation completes.

### 4. DNS Records (at your domain registrar)

For an apex domain (`yourdomain.com`), configure `A` records pointing to GitHub Pages IPs:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

For a `www` subdomain, add a `CNAME` record pointing to `<your-github-username>.github.io`.

---

## Static Routes & SEO

During `npm run build`, Vite generates:

- Static HTML entry points for `/`, `/projects/e-filing`, `/projects/infera`, and `/projects/redbus` with route-specific `<title>`, `<meta>`, Open Graph, Twitter/X cards, and JSON-LD structured data.
- `dist/sitemap.xml` and `dist/robots.txt`.
- `dist/.nojekyll` and `dist/404.html`.
