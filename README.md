<div align="center">

# Galih Ramadhan — Developer Portfolio

**A bilingual, accessibility-first personal portfolio built with React 19, Vite 7, and Tailwind CSS v4.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deploy](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://galihramadhan.vercel.app)
[![Runtime deps](https://img.shields.io/badge/Runtime_dependencies-React_only-success?style=flat-square)](#-built-with)

[**Live Demo**](https://galihramadhan.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/galih-ramadhan-b5a0553aa/) · [**Email**](mailto:galihramadhan5678@gmail.com)

</div>

---

## About the Project

Most student portfolios are a single hard-coded page: every content change means editing JSX, and every recruiter — local or international — gets the same language.

This project solves that. It is a **single-page portfolio with a fully decoupled content layer**: all copy, projects, skills, and contact details live in one file, [`src/data/portfolio.js`](src/data/portfolio.js), as `{ id, en }` value pairs. The UI components never contain a line of content. Adding a project, translating a sentence, or swapping a screenshot is a data edit — not a code change.

**Why it matters**

| Goal | How it is achieved |
| --- | --- |
| Reach both Indonesian and international recruiters | Runtime i18n with browser-language auto-detection and a one-click toggle |
| Stay maintainable for years | Single source of truth for content; components stay purely presentational |
| Never show a broken page | Self-healing image component with automatic placeholder fallback |
| Load instantly, anywhere | Static build, React as the only runtime dependency, no UI or animation libraries |
| Be usable by everyone | Skip-to-content link, focus-visible rings, ARIA labelling, semantic landmarks |

---

## Built With

| Layer | Technology | Why |
| --- | --- | --- |
| **UI library** | React 19 | Hooks-based composition; no class components, no legacy patterns |
| **Build tool** | Vite 7 | Sub-second HMR in development, optimized static bundle for production |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first with a custom design-token layer (`ink` palette, dark-mode variants) |
| **Internationalization** | Custom React Context (`LanguageContext`) | ~60 lines, zero dependencies — no i18next runtime cost for a two-locale site |
| **State & persistence** | React hooks + `localStorage` | Theme and language survive reloads, with private-mode-safe `try/catch` guards |
| **Animation** | `IntersectionObserver` + CSS transitions | Native scroll reveals instead of a third-party animation library |
| **Deployment** | Vercel (static) | Zero-config CI/CD from `main` |

> **Runtime dependencies: `react` and `react-dom`. That is the entire list.** Every interactive feature below is implemented from first principles.

---

## Key Features

### Bilingual (ID / EN) with zero-dependency i18n
A custom `LanguageProvider` exposes a single `t()` resolver that transparently handles `{ id, en }` objects, plain strings, and arrays. Language is auto-detected from `navigator.language`, overridable through a `?lang=en` URL parameter, and persisted to `localStorage`. `document.documentElement.lang` is updated on every switch — correct for both SEO crawlers and screen readers.

### Flash-free dark / light theme
An inline blocking script in [`index.html`](index.html) applies the persisted theme class **before first paint**, eliminating the white flash that affects most client-rendered theme toggles. [`useTheme`](src/hooks/useTheme.js) then owns the class on `<html>` and supports a `?theme=light` override used for clean PDF exports.

### Self-healing images
[`SmartImage`](src/components/SmartImage.jsx) renders a labelled placeholder whenever a `src` is empty **or** the file fails to load, via an `onError` boundary. A missing screenshot can never produce a broken-image icon in front of a recruiter — and dropping the real file into `public/` fixes it with no code change.

### Accessibility and UX detail
Scroll-spy navigation ([`useActiveSection`](src/hooks/useActiveSection.js)) including the bottom-of-page edge case for the final section, `IntersectionObserver`-driven reveal animations that degrade gracefully on legacy browsers, a skip-to-content link, ARIA-labelled controls, and full keyboard focus states throughout.

### Responsive and SEO-ready
Mobile-first layout at every breakpoint, plus Open Graph and Twitter Card metadata, a descriptive document title, and preconnected Google Fonts for a fast first contentful paint.

---

## Challenges & Solutions

**Challenge — bilingual content without shipping an i18n framework.**

Content here is deeply heterogeneous. Some fields need translation (`description`), some are identical in both languages (technology names, URLs), and some are arrays of translated strings (`features`). A key-based library such as i18next would have forced every value into a flat translation catalogue, splitting each project across two files and making content edits error-prone for a non-developer.

**Solution — a polymorphic resolver.** `t(value)` inspects its argument at runtime: a `{ id, en }` object resolves to the active locale, and anything else (string, array, number) passes through untouched. That keeps each project as a *single cohesive object* in one file while still supporting mixed translated and untranslated fields, with a `DEFAULT_LANGUAGE` fallback so a missing translation degrades to Indonesian instead of rendering an empty string.

**Result** — full two-locale support in roughly 60 lines and **0 kB of added dependencies**, with a content-authoring model anyone on the team can follow.

---

## Screenshots

> Replace the placeholders below with your own captures (a `docs/` folder is recommended, 16:9 ratio).

| Hero — dark mode | Projects — light mode |
| :---: | :---: |
| <img src="docs/screenshot-hero-dark.png" alt="Hero section in dark mode" width="100%"> | <img src="docs/screenshot-projects-light.png" alt="Projects section in light mode" width="100%"> |

<div align="center">
<em>Demo GIF placeholder — language toggle and theme switch in action.</em><br>
<img src="docs/demo.gif" alt="Animated demo of the language and theme toggles" width="80%">
</div>

---

## Getting Started

### Prerequisites

| Requirement | Version |
| --- | --- |
| [Node.js](https://nodejs.org) | `>= 20.19` (required by Vite 7) |
| npm | `>= 10` (ships with Node 20+) |

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/galihram27/portofolio.git
cd portofolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app is then available at **http://localhost:5173**.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module replacement |
| `npm run build` | Produce an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally for verification |

### Editing the Content

All content lives in **[`src/data/portfolio.js`](src/data/portfolio.js)** — no component file needs to be touched.

| To change… | Edit this export |
| --- | --- |
| Name, tagline, intro, photo, CV | `profile` |
| Email, phone, LinkedIn, GitHub, location | `contact` |
| About paragraphs and education highlights | `about` |
| Skill groups | `skills` |
| Project cards | `projects` |
| Navigation menu | `navLinks` |
| Button labels and section headings | `ui` |

Images go into `public/` (profile photo) and `public/projects/` (screenshots); the path is referenced from `portfolio.js`, and `SmartImage` covers anything not there yet.

### Deployment

The output is a fully static bundle. On Vercel, import the repository and accept the detected defaults:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

---

## Contact

**Galih Ramadhan** — Informatics undergraduate (GPA 3.87) at Universitas Gunadarma, focused on backend and full stack web development. Currently seeking a Web Development internship.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Galih_Ramadhan-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/galih-ramadhan-b5a0553aa/)
[![Email](https://img.shields.io/badge/Email-galihramadhan5678%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:galihramadhan5678@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-galihram27-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/galihram27)

**Project link:** [github.com/galihram27/portofolio](https://github.com/galihram27/portofolio)

<div align="center">
<sub>Built with React 19, Vite, and Tailwind CSS v4 — a portfolio should demonstrate the craft it claims.</sub>
</div>
