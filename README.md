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

- **Dark / light mode** — respects `prefers-color-scheme`, toggle persists in `localStorage`
- **Site-wide search** — press `/` or click the magnifier; indexes courses, services, projects, jobs, internships, blog posts and technologies
- **Live chat widget** — scripted assistant with quick replies; first message is captured as a lead
- **WhatsApp integration** — floating button and contextual deep links with pre-filled messages
- **Lead management** — every enquiry, demo booking and application lands in the admin dashboard with an editable status
- **Job & internship application system** — with resume upload (type and size validated)
- **Student login system** — registration, session, and a full student dashboard
- **Certificate verification** — QR-style number lookup
- **Fully responsive** — mega-menu on desktop, slide-in drawer on mobile
- Route-level code splitting, scroll restoration, scroll-reveal animations, SEO meta tags and JSON-LD structured data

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
  components/            navbar, footer, cards, forms, search, chat widget, reveal
  context/               theme and auth providers
  lib/storage.js         localStorage helpers
  pages/                 one file per route, plus student/ and admin/ portals
  styles/global.css      design tokens and shared styles
```
