# Eleonora's Corner

My portfolio, early-2000s indie-web style: pixel panels, a capybara pet, sparkles.
Built with [Astro](https://astro.build) and deployed on Vercel. Every page is static except two
small serverless functions: the contact form (`src/pages/api/contact.ts`, sends through
[Resend](https://resend.com)) and the visitor counter (`src/pages/api/visits.ts`, Upstash Redis).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Editing content

Everything you'd edit is in `src/content/`. You never need to touch the components.

| What | Where |
|---|---|
| Welcome text, "currently" box, your photo, Spotify link, LinkedIn/GitHub | `src/content/profile/profile.md` |
| Experience panels | `src/content/experience/<name>.md` |
| Projects | `src/content/projects/<name>.md` |
| Shrines (About = the text under the `---`) | `src/content/shrines/<name>.md` |
| Interests: currently, favorites, hobbies | `src/content/interests/interests.md` |
| Resume page | `src/content/resume/resume.md` |
| Photos | `public/photos/<folder>/` |
| Pixel art (decorations, titles, capybara sprites) | `public/img/` |

A photo with an empty `src: ""` shows a "coming soon" tile. Each Experience/Project panel holds up to 4 photos.

**Privacy:** keep your email and phone number out of every file here; the repo is public.

## Setup on Vercel

1. Import this repo in Vercel (framework: Astro). Name the project `eleonoramesa` for `eleonoramesa.vercel.app`.
2. **Visitor counter:** Vercel → Storage → add **Upstash for Redis** (free) and connect it to the project. It sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
3. **Contact form:** create a free Resend account and an API key, then add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (where messages go) under Settings → Environment Variables.
4. Redeploy. Until steps 2–3 are done, the counter shows `------` and the form says it isn't set up yet.

See `.env.example` for the variable names.
