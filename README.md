# Mahmoud Madi — Personal Portfolio

A minimalist, Swiss-design-inspired personal portfolio for **Mahmoud Madi (محمود ماضي)**, Full Stack Developer. Built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and i18next.

## Features

- **Bilingual (AR / EN) with Full RTL / LTR Support**: Persisted in `localStorage` (`mm_lang`) with automatic document direction (`rtl` / `ltr`) and typography switching (`IBM Plex Sans Arabic` & `Inter`).
- **Light & Dark Mode**: Persisted in `localStorage` (`mm_theme`) with zero-flash initial script and exact color tokens.
- **Centralized Data Architecture**: Update profile info, social links, tech stack, skills, projects, and resume entries from `src/data/` without modifying component code.
- **Honest Status & Dynamic Visibility**: Empty social links, missing CV files, or empty resume sections are automatically hidden rather than displaying placeholder/fabricated data.
- **Interactive Project Filtering & Detail Modal**: Filter by `All`, `Full Stack`, `Frontend`, `Backend`, or `Mobile`, with a lazy-loaded modal for project overview, features, and engineering challenges.
- **Production Contact Form**: Client-side validation, Google reCAPTCHA v2 checkbox, honeypot spam protection, 60s submit cooldown, and real EmailJS integration (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_RECAPTCHA_SITE_KEY`).

## Project Structure

```text
├── public/                 # Static assets (favicon.svg, robots.txt, sitemap.xml)
└── src/
    ├── assets/             # Local media assets
    ├── components/         # Reusable UI components (Navbar, Footer, ProjectCard, etc.)
    ├── context/            # ThemeContext
    ├── data/               # Central data files (profile, techStack, skills, projects, resume)
    ├── hooks/              # Custom hooks (useTheme, useLanguage)
    ├── locales/            # i18n translation files (ar.json, en.json)
    ├── sections/           # Page sections (Hero, About, TechStack, Skills, Projects, Resume, Contact)
    ├── styles/             # Global styles & Tailwind CSS configuration
    └── utils/              # i18n initialization
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and set your EmailJS and reCAPTCHA credentials (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_RECAPTCHA_SITE_KEY`):

   ```bash
   cp .env.example .env
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

## Customization

- **Personal Info & Socials**: Edit `src/data/profile.ts`. To enable CV downloads, place your PDF at `public/cv.pdf` and set `cvUrl: '/cv.pdf'`. To show LinkedIn, fill in its `url`.
- **Tech Stack**: Edit `src/data/techStack.ts`.
- **Skills**: Edit `src/data/skills.ts`.
- **Projects**: Edit `src/data/projects.ts` (update status, descriptions, `liveUrl`, `githubUrl`).
- **Resume Timeline**: Edit `src/data/resume.ts`. Empty arrays are hidden automatically.
- **Translations**: Edit `src/locales/ar.json` and `src/locales/en.json`.

## Deployment

You can deploy the `dist/` output from `npm run build` to **Vercel**, **Netlify**, or **Cloudflare Pages**:

- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Environment variables**: Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_RECAPTCHA_SITE_KEY`, `VITE_GA_MEASUREMENT_ID`, and optionally `VITE_SITE_URL` (your production domain, e.g., `https://mahmoud-madi-portfolio.vercel.app`, to automatically generate `canonical`, `og:url`, `robots.txt` sitemap link, and `sitemap.xml`) in your Vercel project settings.
- **Vercel Configuration**: `vercel.json` is included with `cleanUrls`, security headers, and immutable asset caching.
