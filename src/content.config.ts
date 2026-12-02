import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Student project ideas.
 *
 * Each file in src/content/projects/ is one project. The `status` field
 * controls whether it appears under "Open" or "Closed" on /projects, and
 * `order` lets you pin items to the top regardless of date.
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220).optional(),
    /** Machine-learning and engineering topics a student would work with. */
    stack: z.array(z.string()).default([]),
    /** `open` = recruiting students, `closed` = no longer recruiting. */
    status: z.enum(['open', 'closed']).default('open'),
    /** Sort key; lower numbers appear first. Defaults to the date. */
    order: z.number().optional(),
    /** ISO date the project was first offered. */
    date: z.coerce.date().optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          href: z.url(),
        }),
      )
      .default([]),
    /** Marks the project as a PhD topic rather than a shorter placement. */
    phd: z.boolean().default(false),
  }),
});

const pageMeta = z.object({
  title: z.string(),
  description: z.string(),
});

const indexPage = defineCollection({
  loader: glob({ base: './src/content/pages/index', pattern: 'index.md' }),
  schema: pageMeta.extend({
    researchSummary: z.string(),
    newsHeading: z.string().default('News'),
    newsYear: z.number(),
    contactHeading: z.string(),
    contactCompany: z.string(),
    contactStudent: z.string(),
  }),
});

const bioPage = defineCollection({
  loader: glob({ base: './src/content/pages/bio', pattern: 'bio.md' }),
  schema: pageMeta.extend({
    careerHeading: z.string().default('Career'),
    roles: z.array(
      z.object({
        title: z.string(),
        period: z.string(),
        org: z.string(),
        orgUrl: z.url().optional(),
        points: z.array(z.string()).default([]),
      }),
    ),
  }),
});

const fundingPage = defineCollection({
  loader: glob({ base: './src/content/pages/funding', pattern: 'funding.md' }),
  schema: pageMeta.extend({
    grants: z.array(
      z.object({
        title: z.string(),
        period: z.string(),
        year: z.number(),
        role: z.string().optional(),
        highlight: z.boolean().default(false),
        funder: z.string().optional(),
        amount: z.string().optional(),
        partners: z.string().optional(),
        description: z.string(),
        url: z.url().optional(),
      }),
    ),
  }),
});

const papersPage = defineCollection({
  loader: glob({ base: './src/content/pages/papers', pattern: 'papers.md' }),
  schema: pageMeta.extend({
    searchLabel: z.string(),
    searchPlaceholder: z.string(),
    allLabel: z.string().default('All'),
    filterLabel: z.string(),
    emptyState: z.string(),
  }),
});

const projectsPage = defineCollection({
  loader: glob({
    base: './src/content/pages/projects',
    pattern: 'ideas.md',
  }),
  schema: pageMeta.extend({
    ideas: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        url: z.url(),
      }),
    ),
  }),
});

const studentsPage = defineCollection({
  loader: glob({
    base: './src/content/pages/students',
    pattern: 'students.md',
  }),
  schema: pageMeta.extend({
    scholarships: z
      .array(
        z.object({
          year: z.string(),
          items: z.array(
            z.object({
              text: z.string(),
              href: z.url().optional(),
              label: z.string().optional(),
            }),
          ),
        }),
      )
      .default([]),
  }),
});

const servicesPage = defineCollection({
  loader: glob({ base: './src/content/pages/services', pattern: 'services.md' }),
  schema: pageMeta.extend({
    groups: z.array(
      z.object({
        title: z.string(),
        blurb: z.string(),
        items: z.array(
          z.object({
            role: z.string().optional(),
            highlight: z.boolean().default(false),
            venue: z.string(),
            years: z.string().optional(),
            note: z.string().optional(),
            url: z.url().optional(),
          }),
        ),
      }),
    ),
  }),
});

const awards = defineCollection({
  loader: glob({ base: './src/content/awards', pattern: 'awards.md' }),
  schema: z.object({
    items: z.array(
      z.object({
        title: z.string(),
        year: z.number(),
        venue: z.string(),
        note: z.string().optional(),
      }),
    ),
  }),
});

export const collections = {
  projects,
  indexPage,
  bioPage,
  fundingPage,
  papersPage,
  projectsPage,
  studentsPage,
  servicesPage,
  awards,
};