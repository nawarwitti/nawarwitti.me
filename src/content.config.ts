import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Every folder in src/content/ has one file (or one sub-folder) per language: en and tr.

// An image slot: set `src` (a path inside /public) once the real file exists.
// Until then the site shows a dashed placeholder with `label` as its text.
const image = z.object({
  label: z.string(),
  src: z.string().optional(),
  alt: z.string().optional(),
  // 'contain' shows the whole image without cropping — use it for schematics and screenshots.
  fit: z.enum(['cover', 'contain']).optional(),
});

// Projects: src/content/projects/en/<slug>.md and src/content/projects/tr/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // Shorter title for project cards and lists (e.g. just the device name)
    cardTitle: z.string().optional(),
    fullTitle: z.string().optional(),
    summary: z.string(),
    status: z.enum(['Completed', 'In progress']),
    // Own wording for the status (the enum still sets the badge colour): statusText on the
    // project page, statusShort on cards and lists.
    statusText: z.string().optional(),
    statusShort: z.string().optional(),
    date: z.string().optional(),
    context: z.string().optional(),
    contextTags: z.array(z.string()).default([]),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    // Show the interactive filter lab on this project page (biosignal front-end).
    lab: z.boolean().default(false),
    order: z.number(),
    cover: image,
    problem: z.string().optional(),
    approach: z.string().optional(),
    chain: z.array(z.object({ name: z.string(), role: z.string() })).default([]),
    chainNote: z.string().optional(),
    chainImage: image.optional(),
    whatIDid: z.array(z.string()).default([]),
    workImages: z.array(image).default([]),
    resultsTitle: z.string().optional(),
    results: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          // pass: target met · wip: works, still being improved
          state: z.enum(['pass', 'wip']).optional(),
        }),
      )
      .default([]),
    resultsNote: z.string().optional(),
    resultsImages: z.array(image).default([]),
    tools: z.array(z.string()).default([]),
    gallery: z.array(image).default([]),
    nextSteps: z.array(z.string()).default([]),
    disclaimer: z.string().optional(),
    // Copyright / availability line under the disclaimer, with a button to the contact page
    rights: z.string().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/experience' }),
  schema: z.object({
    jobs: z.array(
      z.object({
        company: z.string(),
        location: z.string(),
        order: z.number(),
        summary: z.string(),
        roles: z.array(z.object({ role: z.string(), dates: z.string() })),
        bullets: z.array(z.string()),
        links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      }),
    ),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    headline: z.string(),
    pitch: z.string(),
    location: z.string(),
    email: z.email(),
    linkedin: z.url(),
    website: z.url(),
    cv: z.string(),
    // Optional: add { "label": "...", "src": "/photo.jpg", "alt": "..." } to show a photo.
    photo: image.optional(),
    summary: z.string(),
    about: z.array(z.string()),
    quickFacts: z.array(z.object({ value: z.string(), label: z.string() })),
    education: z.array(z.object({ degree: z.string(), school: z.string(), dates: z.string() })),
    certifications: z.array(z.object({ name: z.string(), issuer: z.string().optional() })),
  }),
});

const skillGroup = z.object({
  label: z.string(),
  heading: z.string(),
  items: z.array(z.string()),
  // Languages only: level of each item on LinkedIn's 5-step scale (5 = native).
  levels: z.array(z.number().int().min(1).max(5)).optional(),
});

const skills = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/skills' }),
  schema: z.object({ engineering: skillGroup, business: skillGroup, languages: skillGroup }),
});

// Services page (circuit design work for clients): one file per language.
const services = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/services' }),
  schema: z.object({
    metaTitle: z.string(),
    metaDescription: z.string(),
    eyebrow: z.string(),
    heading: z.string(),
    intro: z.string(),
    ctaPrimary: z.string(),
    ctaSecondary: z.string(),
    offersHeading: z.string(),
    proofLabel: z.string(),
    // projects: slugs of the projects that show this skill in practice
    offers: z.array(
      z.object({ title: z.string(), text: z.string(), projects: z.array(z.string()) }),
    ),
    processHeading: z.string(),
    steps: z.array(z.object({ title: z.string(), text: z.string() })),
    deliverablesHeading: z.string(),
    deliverables: z.array(z.string()),
    pricingHeading: z.string(),
    pricingText: z.string(),
    // Optional questions and answers; the section shows only when there are some.
    faqHeading: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    ctaHeading: z.string(),
    ctaText: z.string(),
    mailSubject: z.string(),
    mailBody: z.string(),
  }),
});

// All interface text (menus, headings, buttons, page titles). One file per language.
const ui = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/ui' }),
  schema: z.any(),
});

export const collections = { projects, experience, profile, skills, ui, services };
