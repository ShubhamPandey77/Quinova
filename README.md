# Quinova IT Solutions

This repository is a Next.js App Router application. The existing Quinova design, routes, animations, and public assets are preserved in the React component tree while Next.js supplies routing, server-rendered metadata, sitemap/robots metadata routes, and the contact API.

## Local development

```bash
npm install
npm run dev
```

Use `npm run build` for the production build and `npm run start` to serve it.

On managed Windows devices that block Next's native SWC binary, the project scripts automatically use Next's installed WebAssembly fallback. This is local-only; Vercel/Linux uses the standard native compiler. Set `NEXT_USE_NATIVE_SWC=1` to bypass the fallback after your IT policy permits the native binary.

## Contact email configuration

Copy `.env.example` to `.env.local` and set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and `CONTACT_EMAIL`. Keep these values in Vercel environment settings for preview and production; do not use `NEXT_PUBLIC_` variables for them. The contact route returns a safe configuration error until these variables are present.

## Deployment

Import this repository into Vercel with its root directory set to this project. Deploy a preview, test all routes and a real contact-email delivery, then configure `quinova.tech` and `www.quinova.tech` using the exact DNS values Vercel displays. Keep the existing Hostinger site active until the preview passes verification.
