# Real-Tech — Software Development Company & IT Training Institute

A complete marketing + portal website for Real-Tech (Pune), built with **React 19 + Vite** and
React Router. Everything is client-side: no backend is required to run or demo it.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## What is in here

**16 top-level sections, 99 routes in total.**

| Area | Route | Notes |
|---|---|---|
| Home | `/` | Hero with demo-booking form, services, courses, why-us, tech stack, stats, projects, testimonials, CTA, contact |
| About | `/about` | Overview, story timeline, mission, vision, values, team, achievements, Pune office + map |
| Services | `/services`, `/services/:slug` | 5 groups — website, software, mobile, UI/UX, digital — 31 individual offerings with indicative pricing |
| Technologies | `/technologies` | 28 technologies across frontend, backend, database and tooling, each linked to the courses that teach it |
| Training | `/training`, `/training/:slug` | **24 courses** across Web Development, Programming, Data & Analytics, AI and Other Training |
| Projects | `/projects`, `/projects/:slug` | 12 case studies (company + student) with tech, description, outcome, live demo and GitHub links |
| Internships | `/internships`, `/internships/:slug` | 7 tracks with tasks, projects, evaluation and an online application form |
| Careers | `/careers`, `/careers/:slug` | 7 roles with JD, skills, experience, location and an apply form with resume upload |
| Corporate Training | `/corporate-training` | Company, college and industrial training programmes |
| Placement | `/placement` | Resume, LinkedIn, GitHub, portfolio, mock interviews, job assistance, success stories |
| Testimonials | `/testimonials` | Tabbed: students, clients, Google reviews, video, success stories |
| Blog | `/blog`, `/blog/:slug` | 10 full articles with category filter, search and share buttons |
| Contact | `/contact` | Address, Google Map embed, phones, email, WhatsApp, hours, enquiry form |
| Demo booking | `/book-demo` | Free demo class booking |
| Certificate verification | `/verify-certificate` | Look up a certificate number against the registry |
| Student portal | `/student/login`, `/student/register`, `/student/dashboard/*` | Dashboard, my courses, materials, assignments, project submission, attendance, certificates, profile |
| Admin | `/admin/*` | Lead management, demo bookings, job applications, internship applications, students, submissions, email notifications |

### Every course page includes
Overview · who can join · prerequisites · full module-by-module syllabus (accordion) · duration ·
online/offline details · projects · assignments · interview preparation · resume building ·
placement assistance · certificate · trainer profile · fees · enquiry form.

## Advanced features

- **Professional icon system** — [Lucide](https://lucide.dev) SVG icons throughout, no emoji. All icons go through one registry ([`src/components/Icon.jsx`](src/components/Icon.jsx)), so content files reference them by name (`icon: 'graduation-cap'`) and the whole set can be swapped in one place. Brand marks (LinkedIn, GitHub, Instagram, Facebook, YouTube, WhatsApp) are hand-drawn SVGs.
- **Sliders** — a dependency-free [`Carousel`](src/components/Carousel.jsx) with arrows, dots, autoplay, pause-on-hover/focus, touch-swipe and responsive slides-per-view (3 → 2 → 1). Used for featured courses, projects, testimonials, success stories, team and blog posts. A companion `Marquee` powers the seamless trust and technology rails.
- **Motion** — scroll-reveal with five direction variants, count-up statistics, a typewriter hero headline, a scroll-progress bar in the header, page-transition fades, floating hero badge, drifting glow, button sheen and icon-tile hover states. Every animation is disabled under `prefers-reduced-motion`.
- **Dark / light mode** — respects `prefers-color-scheme`, toggle persists in `localStorage`
- **Site-wide search** — press `/` or click the magnifier; indexes courses, services, projects, jobs, internships, blog posts and technologies
- **Live chat widget** — scripted assistant with quick replies; first message is captured as a lead
- **WhatsApp integration** — floating button and contextual deep links with pre-filled messages
- **Lead management** — every enquiry, demo booking and application lands in the admin dashboard with an editable status
- **Job & internship application system** — with resume upload (type and size validated)
- **Student login system** — registration, session, and a full student dashboard
- **Certificate verification** — QR-style number lookup
- **Fully responsive** — mega-menu on desktop, slide-in drawer on mobile, no horizontal overflow at any width
- Route-level code splitting, scroll restoration, SEO meta tags and JSON-LD structured data

## Demo credentials

| Role | How to get in |
|---|---|
| Student | Register at `/student/register` — takes a few seconds |
| Admin | `/student/login` with `admin@realtech.in` / `admin123` |

## Data & persistence

All content lives in `src/data/` as plain JavaScript modules — edit these to change the site's
copy, courses, projects, jobs or articles. Form submissions, accounts and sessions are stored in
`localStorage` via `src/lib/storage.js`.

> **Note:** this is a front-end demo. Authentication is not a security boundary and uploaded
> resumes never leave the browser (only the file name is recorded). Replace `src/lib/storage.js`
> and `src/context/AuthContext.jsx` with real API calls before going to production.

## Project layout

```
public/logo.svg          brand mark (also in src/assets/)
src/
  data/                  all site content (courses, services, projects, careers, blog, …)
  components/
    Icon.jsx             icon registry — every glyph in the site resolves here
    Carousel.jsx         Carousel + Marquee sliders
    Reveal.jsx           scroll-reveal, Counter, TypeCycle
    ScrollProgress.jsx   reading-progress bar
    Navbar/Footer/Cards/forms/search/chat widget
  context/               theme and auth providers
  lib/storage.js         localStorage helpers
  pages/                 one file per route, plus student/ and admin/ portals
  styles/global.css      design tokens, motion utilities, shared styles
```

## Changing an icon

Icons are referenced by name in the data files:

```js
{ slug: 'devops', name: 'DevOps', icon: 'container', … }
```

To use a different glyph, pick a name from [lucide.dev](https://lucide.dev), add it to the
`REGISTRY` map in [`src/components/Icon.jsx`](src/components/Icon.jsx), then reference that key.
An unknown name falls back to a neutral glyph rather than crashing.
