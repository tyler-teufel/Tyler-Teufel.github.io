# AGENTS.md — Tyler Teufel Portfolio

## Project overview
Personal portfolio website for Tyler Teufel, Software Engineer I (DevOps) at LPL Financial.

## Stack
- **Framework**: Next.js 16.2, App Router, Turbopack
- **Styling**: Tailwind CSS v4 (CSS-first, no tailwind.config.ts — tokens live in `src/styles/globals.css`)
- **Animations**: Framer Motion
- **Fonts**: Geist Mono (display/headings), Geist (body), JetBrains Mono (code blocks)
- **Deployment**: Vercel / GitHub Pages
- **Contact**: Resend API (`src/app/api/contact/route.ts`)

## Key rules
- DO NOT use `middleware.ts` — use `proxy.ts` if a proxy layer is needed
- GitHub API calls MUST use `"use cache"` + `cacheLife('hours')` — never use fetch cache options
- React Compiler is enabled (`experimental.reactCompiler: true`) — no `useMemo`/`useCallback` needed
- All content lives in `src/lib/constants.ts` — never hardcode content in components
- Design tokens live in `src/styles/globals.css` under `@theme {}` — reference as CSS custom properties
- No `@apply` abuse — use Tailwind utility classes directly in JSX
- No comments unless the WHY is non-obvious

## File structure
```
src/
├── app/
│   ├── layout.tsx          ← fonts, metadata, OG, Sidebar wrapper
│   ├── page.tsx            ← section orchestration
│   └── api/contact/route.ts
├── components/
│   ├── nav/Sidebar.tsx     ← fixed desktop nav + mobile hamburger
│   ├── sections/           ← Hero, About, Skills, Experience, Projects, Honors, Contact
│   ├── ui/                 ← Terminal, ProjectCard, Badge, Timeline
│   └── animations/FadeUp.tsx
├── lib/
│   ├── github.ts           ← "use cache" + cacheLife
│   └── constants.ts        ← single content source of truth
└── styles/globals.css      ← Tailwind v4 + CSS custom properties
```

## Design tokens (CSS custom properties)
```
--color-bg-deep:    #0d1117   (page background)
--color-bg-surface: #161b22   (sidebar, cards)
--color-bg-elevated:#1c2128   (terminal chrome, inputs)
--color-border:     #30363d
--color-accent-teal:  #64ffda  (primary accent, links, glow)
--color-accent-amber: #fbbf24  (secondary, warnings)
--color-accent-coral: #f87171  (tertiary, errors)
--color-text-primary: #e6edf3
--color-text-muted:   #8b949e
--color-text-faint:   #484f58
```

## Build & dev
```bash
npm run dev    # Turbopack dev server
npm run build  # Production build
npm run lint   # ESLint
```

## Session progress
- [x] Session 1: Foundation (scaffold, globals.css, layout, Sidebar, Hero + Terminal)
- [ ] Session 2: About, Skills, Experience
- [ ] Session 3: Projects (GitHub API), Honors, Contact, FadeUp, mobile pass, Lighthouse
