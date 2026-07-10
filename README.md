# Sneha Manna — Portfolio

A production-ready personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Stack

| Tool | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework & routing |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations & transitions |
| Lucide React | Icons |

## Project Structure

```
sneha-portfolio/
├── app/
│   ├── globals.css          # Design tokens, animations, custom CSS
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Page composition
├── components/
│   ├── Navbar.tsx           # Sticky nav with mobile menu
│   ├── Footer.tsx           # Footer with social links
│   └── sections/
│       ├── Hero.tsx         # Hero with stats + ambient orbs
│       ├── About.tsx        # Bio + fact cards
│       ├── Skills.tsx       # Skill groups grid
│       ├── Projects.tsx     # Project cards with GitHub links
│       ├── Experience.tsx   # Work experience + education + certs
│       ├── Achievements.tsx # Milestone cards
│       └── Contact.tsx      # Contact form + social links
└── lib/
    ├── data.ts              # All portfolio content (edit this!)
    └── utils.ts             # cn() utility

```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customisation

All content lives in `lib/data.ts`. Update the `personal`, `skills`, `projects`, `experience`, `education`, `certifications`, and `achievements` objects — no other files need touching.

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload the .next folder or connect your GitHub repo
```

### GitHub Pages (static export)

Add to `next.config.ts`:
```ts
output: 'export'
```

Then:
```bash
npm run build
# Deploy the `out/` folder
```

## Adding a Contact Form Backend

The contact form currently opens a `mailto:` link. To use a real backend:

1. **Formspree** — replace the `handleSubmit` action URL in `Contact.tsx`
2. **EmailJS** — install `@emailjs/browser` and call `emailjs.send()`
3. **Resend** — create an API route at `app/api/contact/route.ts`

## Performance

- Static generation (all pages pre-rendered)
- No third-party scripts
- Framer Motion animations respect `prefers-reduced-motion`
- Semantic HTML throughout

## License

MIT
