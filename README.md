# Vertex Partners

> Strategic Insights. Measurable Impact.

A premium executive search and HR consulting website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

**Live:** [vertexpartners.com](https://vertexpartners.com)

---

## Tech stack

- **[Next.js 14](https://nextjs.org)** — App Router, RSC, optimized fonts
- **[TypeScript](https://www.typescriptlang.org)** — Type safety
- **[Tailwind CSS](https://tailwindcss.com)** — Design tokens + utility-first
- **[Framer Motion](https://www.framer.com/motion/)** — Orchestrated animations
- **[Lucide Icons](https://lucide.dev)** — Clean SVG icon system
- **Playfair Display + Montserrat** — Editorial type pairing via `next/font`

---

## Design philosophy

Built on a synthesis of seven design-skill repositories — Anthropic's `frontend-design`, `ui-ux-pro-max`, `julianoczkowski/designer-skills`, `ihlamury/design-skills`, `bergside/awesome-design-skills`, `Owl-Listener/designer-skills`, and `ConardLi/garden-skills`.

The aesthetic is **Editorial / Magazine** — restrained, type-led, print-inspired — appropriate for an executive advisory firm. The signature moment: massive gold gradient numbers (the "spend boldness in one place" principle), italic gold-accented words, and 60 px editorial hairline dividers.

**Key principles applied:**

- "The hero is a thesis" — large editorial h1 (40-76 px), orchestrated entrance
- "Typography carries personality" — opinionated Playfair + Montserrat pairing
- "Structure is information" — editorial rules encode content meaning
- "Spend boldness in one place" — gold gradient numbers as the signature element
- "Restraint and self-critique" — every element earns its place
- Glassmorphism, magnetic buttons, scroll-triggered reveals, ease-out cubic counter animations

---

## Project structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout, fonts, metadata
│   ├── globals.css           # Design tokens, base styles
│   ├── page.tsx              # Home
│   ├── about/                # /about
│   ├── services/             # /services
│   ├── process/              # /process
│   ├── team/                 # /team
│   ├── insights/             # /insights
│   ├── case-studies/         # /case-studies
│   ├── contact/              # /contact
│   ├── sitemap.ts            # Auto-generated sitemap
│   ├── robots.ts             # robots.txt
│   ├── not-found.tsx         # 404
│   └── icon.svg              # Favicon
├── components/
│   ├── layout/               # Navbar, Footer, ScrollProgress
│   ├── sections/             # Hero, Services, Process, Impact, etc.
│   ├── ui/                   # Button, EditorialRule, AnimatedNumber, etc.
│   └── motion/               # Reveal, MagneticButton
├── lib/
│   ├── content.ts            # All site copy (single source of truth)
│   ├── design-tokens.ts      # Design system tokens
│   └── utils.ts              # cn(), formatNumber
└── public/
    ├── Logo1.png             # Primary logo
    └── Logo2.png             # Footer logo
```

---

## Local development

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build

# Start production server
npm run start
```

Requires **Node.js 18.17+**.

---

## Deploying to Vercel

The project is **Vercel-ready out of the box**. The fastest way to deploy:

### Option 1: Vercel dashboard (recommended)

1. Push this repository to GitHub
2. Visit [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel auto-detects Next.js — no configuration needed
5. Click **Deploy**

### Option 2: Vercel CLI

```bash
# Install the Vercel CLI
npm i -g vercel

# Deploy from the project root
vercel

# Deploy to production
vercel --prod
```

### Environment variables

None required. All content is statically defined in `src/lib/content.ts`.

To customize the site URL in metadata, update the `site.url` field in `src/lib/content.ts`.

---

## Customizing content

All copy lives in **`src/lib/content.ts`** — edit the typed exports (e.g. `hero`, `services`, `team`) and the site updates across every page.

To replace the brand logos, drop your files into `public/` as `Logo1.png` and `Logo2.png` (or update the `src` paths in `Navbar.tsx` and `Footer.tsx`).

---

## Design tokens

Colors and typography are defined as Tailwind theme extensions in `tailwind.config.ts`. The complete design system source-of-truth is `src/lib/design-tokens.ts`.

**Brand colors**

| Token | Hex | Use |
|---|---|---|
| `navy.900` | `#0B2343` | Executive Navy (primary dark) |
| `navy.500` | `#294E7A` | Slate Blue (secondary) |
| `gold.600` | `#C9A86A` | Premium Gold (accent) |
| `gold.400` | `#D8BF8A` | Gold (lighter accent) |
| `ivory` | `#F7F8FA` | Corporate White (background) |
| `gray.executive` | `#636B74` | Executive Gray (text) |

---

## Accessibility

- Semantic HTML (`header`, `nav`, `main`, `article`, `footer`)
- Skip-to-content link
- Focus-visible outlines (gold)
- WCAG AA color contrast
- `prefers-reduced-motion` respected
- Keyboard navigation throughout
- ARIA labels on interactive elements

---

## License

© Vertex Partners Pte Ltd. All rights reserved.
