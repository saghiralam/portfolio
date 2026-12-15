# Developer Portfolio

A responsive single-page developer portfolio built with **React 19**, **TypeScript**, **Vite** and **Tailwind CSS v4**.

- Mobile-first, with a dark/light theme that follows the system setting and remembers the visitor's choice
- Smooth-scroll navigation, a sticky navbar that highlights the current section, and subtle scroll-reveal animations
- Accessible: semantic HTML, skip link, labelled controls, visible keyboard focus, `prefers-reduced-motion` support
- SEO basics: title, meta description, canonical URL, Open Graph and Twitter cards
- No UI or icon libraries. The production JS bundle is about 70 KB gzipped.

## Getting started

Requirements: Node.js 18+ and npm.

```bash
npm install       # install dependencies
npm start         # dev server at http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

## Make it yours

Almost everything you need to change is in **one file**: [`src/data/portfolio.ts`](src/data/portfolio.ts).

| What | Where |
| --- | --- |
| Name, role, bio, email, location | `profile` in `src/data/portfolio.ts` |
| Social links (GitHub, LinkedIn, X, email) | `socials` |
| Skills, projects, experience, education, certifications | `skillGroups`, `projects`, `experience`, `education`, `certifications` |
| Optional sections: achievements, open source, testimonials, blog | Set an array to `[]` to hide that section |
| Contact form delivery | `contactFormEndpoint` (see below) |
| Profile photo | Replace `public/images/profile.svg` (or point `profile.photo` at a new file) |
| Project screenshots | Replace `public/images/project-*.svg` (or point `image` at a new file) |
| Resume | Replace `public/resume.pdf` (keep the file name) |
| Social share image | Replace `public/og-image.png` (1200×630) |
| Favicon | Replace `public/favicon.svg` |
| Page title, description, Open Graph URLs | `index.html`: replace `Your Name` and `https://your-domain.com` |
| Accent colour | The `--color-accent-*` values in `src/css/index.css` |

### Images

For the fastest loading, export screenshots and photos as **WebP or AVIF**, about 800×450 for project screenshots and 480×560 for the profile photo. Every image below the hero is lazy-loaded and has its width and height set, so the layout doesn't jump while images load.

### Contact form

With no endpoint set, submitting the form opens the visitor's email app with the message filled in. To receive messages directly, create a free form at a service such as [Formspree](https://formspree.io) and paste its endpoint:

```ts
export const contactFormEndpoint = 'https://formspree.io/f/your-id';
```

The form sends `{ name, email, message }` as JSON.

## Project structure

```
├── index.html                 # SEO / Open Graph tags, no-flash theme script
├── public/
│   ├── favicon.svg
│   ├── og-image.png           # social share image
│   ├── resume.pdf             # placeholder resume
│   └── images/                # profile + project placeholders
└── src/
    ├── main.tsx               # entry point
    ├── App.tsx                # page layout and section order
    ├── css/index.css          # Tailwind, theme tokens, animations
    ├── data/portfolio.ts      # ← ALL CONTENT LIVES HERE
    ├── types/index.ts         # content types
    ├── hooks/
    │   ├── useTheme.ts        # dark/light toggle + persistence
    │   ├── useInView.ts       # scroll-reveal trigger
    │   └── useActiveSection.ts# navbar active-link tracking
    ├── utils/date.ts          # date formatting
    ├── components/
    │   ├── layout/            # Navbar, Footer, ThemeToggle
    │   ├── ui/                # Button, Card, Section, Reveal, Tag, Icons, SocialLinks
    │   ├── projects/          # ProjectCard
    │   └── contact/           # ContactForm
    └── sections/              # Hero, About, Skills, Projects, Experience, Education,
                               # Achievements, OpenSource, Testimonials, Blog, Contact, Resume
```

To reorder, add or remove sections, edit `src/App.tsx`. To add a section to the navbar, add its `id` to `navLinks` in `src/data/portfolio.ts`.

## Deploying

The build output in `dist/` is a static site, so any static host works:

- **Vercel / Netlify:** import the repo. The build command is `npm run build` and the output directory is `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.ts`, then publish `dist/`.

After deploying, update the canonical and Open Graph URLs in `index.html` to your real domain.
