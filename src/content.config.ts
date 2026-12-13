import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A photo under /public. Leave `src` empty to show a "coming soon" placeholder tile. */
const photo = z.object({
  src: z.string().default(''),
  alt: z.string(),
});

const link = z.object({ label: z.string(), href: z.string() });

const dir = (name: string) => glob({ pattern: '**/*.md', base: `./src/content/${name}` });

/** Experience and Projects share one shape: a short panel with a summary and up to 4 photos. */
const entry = z.object({
  /** Lower numbers appear first. */
  order: z.number(),
  name: z.string(),
  role: z.string(),
  dates: z.string(),
  location: z.string().optional(),
  summary: z.string(),
  photos: z.array(photo).max(4).default([]),
  links: z.array(link).default([]),
});

const experience = defineCollection({ loader: dir('experience'), schema: entry });
const projects = defineCollection({ loader: dir('projects'), schema: entry });

/** A shrine page. The Markdown body is the About section. */
const shrines = defineCollection({
  loader: dir('shrines'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    /** One line shown on the Shrines list. */
    tagline: z.string(),
    gallery: z.array(photo).default([]),
    /** Instagram post URLs (instagram.com/p/... or /reel/...), shown as a slideshow of official embeds. */
    instagram: z.array(z.string()).default([]),
    /** Talks/workshops: a cover image plus the full slides as a PDF, both under /public. */
    presentations: z
      .array(z.object({ title: z.string(), event: z.string().optional(), cover: z.string(), pdf: z.string() }))
      .default([]),
    links: z.array(link).default([]),
  }),
});

const profile = defineCollection({
  loader: dir('profile'),
  schema: z.object({
    name: z.string(),
    /** Path under /public, e.g. /photos/me/me.jpg. Empty shows a placeholder. */
    photo: z.string().default(''),
    /** Playful welcome text on the home page. */
    welcome: z.string(),
    currently: z.array(z.object({ label: z.string(), value: z.string() })),
    linkedin: z.string(),
    github: z.string(),
    /** A Spotify playlist/album/track link (open.spotify.com/...). Empty shows a placeholder. */
    spotify: z.string().default(''),
  }),
});

const interests = defineCollection({
  loader: dir('interests'),
  schema: z.object({
    currently: z.array(z.object({ icon: z.string(), label: z.string(), value: z.string() })),
    favorites: z.array(z.object({ label: z.string(), items: z.array(z.string()) })),
    hobbies: z.array(z.object({ name: z.string(), text: z.string(), photo: z.string().default('') })),
  }),
});

const resume = defineCollection({
  loader: dir('resume'),
  schema: z.object({
    name: z.string(),
    linkedin: z.string(),
    summary: z.string(),
    education: z.array(
      z.object({ school: z.string(), location: z.string(), degree: z.string(), minor: z.string().optional(), dates: z.string() }),
    ),
    sections: z.array(
      z.object({
        title: z.string(),
        items: z.array(
          z.object({
            org: z.string(),
            role: z.string(),
            location: z.string().optional(),
            dates: z.string(),
            link: z.string().optional(),
            bullets: z.array(z.string()),
          }),
        ),
      }),
    ),
    skills: z.array(z.object({ label: z.string(), items: z.string() })),
  }),
});

export const collections = { experience, projects, shrines, profile, interests, resume };
