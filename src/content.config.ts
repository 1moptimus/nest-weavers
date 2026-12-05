import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

// Portfolio projects: one Markdown file per project in src/content/projects/.
// Images are referenced by relative path and optimised by astro:assets at build.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      location: z.string(),
      area: z.string().optional(), // neighbourhood shown on the map card, e.g. "Jubilee Hills"
      coordinates: z.object({
        lat: z.number().min(-90).max(90),
        lng: z.number().min(-180).max(180),
      }),
      year: z.number().int(),
      category: z.string(),
      cover: image().optional(),
      gallery: z.array(image()).default([]),
      beforeAfter: z
        .array(z.object({ label: z.string(), before: image(), after: image() }))
        .default([]),
      order: z.number().int().default(100),
      draft: z.boolean().default(false),
    }),
});

// Editable page copy: one entry per page, keyed by id (e.g. "home") in src/content/pages/pages.json.
// Pages may also carry content sections (heading, intro, items) rendered by src/components/PageSections.astro.
const pageSection = z.object({
  heading: z.string(),
  intro: z.string().optional(),
  style: z
    .enum([
      'cards',
      'steps',
      'list',
      'statements',
      'columns',
      'tiles',
      'questions',
      'rows',
      'band',
      'timeline',
      'faq',
      'closing',
      'icons',
    ])
    .default('cards'),
  items: z
    .array(
      z.object({
        title: z.string(),
        text: z.string().optional(),
        // Line icon for the "icons" layout (src/components/LineIcon.astro).
        icon: z
          .enum([
            'calendar',
            'layers',
            'shield',
            'home',
            'globe',
            'clipboard',
            'palette',
            'handshake',
          ])
          .optional(),
      }),
    )
    .default([]),
});

const pages = defineCollection({
  loader: file('./src/content/pages/pages.json'),
  schema: ({ image }) =>
    z
      .object({
        heroTitle: z.string(),
        heroText: z.string(),
        // Optional hero photo (used by the home page). Path is relative to pages.json.
        heroImage: image().optional(),
        heroImageAlt: z.string().optional(),
        // Optional hero carousel (home page): two or more photos replace the single hero photo.
        heroSlides: z
          .array(z.object({ image: image(), alt: z.string().trim().min(1) }))
          .default([]),
        // Optional YouTube video (home page): plays muted and looped over the hero photos once it has started.
        heroVideo: z.string().trim().optional(),
        // Optional headline for the highlighted band (home page), e.g. years of experience and area completed.
        highlight: z.string().optional(),
        // Optional long-form text in paragraphs (about page: the studio's story, beside the founders photo).
        story: z.array(z.string().trim().min(1)).default([]),
        // Optional key points (about page: a bulleted list beside the founders photo, shown instead of the story).
        glance: z
          .object({
            heading: z.string().trim().optional(),
            items: z
              .array(
                z.object({
                  title: z.string().trim().min(1),
                  text: z.string().trim().optional(),
                }),
              )
              .min(1),
          })
          .optional(),
        sections: z.array(pageSection).default([]),
        // Optional dropdowns on a form (used by the contact page). The label is also the field name in the enquiry email.
        enquiryFields: z
          .array(
            z.object({
              label: z.string().min(1),
              options: z.array(z.string().min(1)).min(1),
            }),
          )
          .default([]),
      })
      .refine((d) => !d.heroImage || !!d.heroImageAlt?.trim(), {
        message: 'heroImageAlt is required when heroImage is set',
        path: ['heroImageAlt'],
      }),
});

// Map-only pins: past work with no photos or project page, shown as small pins on the home map.
// Stored as { "pins": [...] } in src/content/pins/pins.json (the shape Decap's list widget writes).
// Pins outside the map area appear as arrows at the map edge, pointing toward the place.
const pins = defineCollection({
  loader: file('./src/content/pins/pins.json', {
    parser: (text) =>
      (JSON.parse(text).pins ?? []).map(
        (p: Record<string, unknown>, i: number) => ({
          id: `pin-${i + 1}`,
          ...p,
        }),
      ),
  }),
  schema: z.object({
    title: z.string().trim().min(1),
    area: z.string().trim().min(1), // neighbourhood or town, e.g. "Kokapet"
    coordinates: z.object({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
  }),
});

export const collections = { projects, pages, pins };
