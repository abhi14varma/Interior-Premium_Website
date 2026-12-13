# ATELIER NOIR

An editorial website concept for a fictional luxury architecture and interior design studio. It pairs architectural imagery, restrained typography and an ivory, charcoal and bronze palette across the studio's work, services and project enquiries.

> This is a fictional portfolio concept. Project names, client quotes, studio contact details and statistics are illustrative. The enquiry form validates in the browser and simulates a delay; it does not send email or store submissions.

## Run locally

Requirements: Node.js 20.19 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Routes

- `/` — studio introduction, services, selected projects, philosophy and testimonials.
- `/studio` — philosophy, approach, process and team.
- `/services` — five service areas with deliverables and enquiry links.
- `/projects` — category filters for residential, commercial, hospitality and interior projects.
- `/projects/[slug]` — static project detail pages generated from `src/data/projects.ts`.
- `/contact` — studio details and validated project enquiry form.

## Stack

- Next.js 16 App Router and React 19
- TypeScript and Tailwind CSS 4
- Framer Motion and Lucide React
- React Hook Form and Zod
- Self-hosted Cormorant Garamond and DM Sans font files

## Structure

```text
src/
  app/                  App Router pages, metadata, global styles
  components/           Layout, home, contact, project and UI components
  data/                 Fictional service, project and testimonial content
  lib/                  Form schema and submission integration boundary
  types/                Shared project and service types
```

Architectural photography is served from Unsplash via Next.js Image Optimization. The remote image host is configured in `next.config.ts`.

## Connect a real enquiry service

Replace `submitEnquiryMock` in `src/lib/validations.ts` with a `fetch` call to a protected server endpoint. Add server-side validation and only report delivery success after the API confirms it. The current form intentionally tells visitors that it is a local demo.

## Deploy to Vercel

Import the repository into Vercel and keep the default Next.js build command (`npm run build`). No environment variables are required for the demo. Configure any future email provider and its secrets in Vercel environment variables after the API integration is implemented.

Add a hosted demo URL and screenshots to this README after deploying; neither exists yet.
