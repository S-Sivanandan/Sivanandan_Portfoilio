import { z, defineCollection } from 'astro:content';

const cosmosCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['discovery', 'research', 'honor', 'publication']),
    tags: z.array(z.string()),
    abstract: z.string(),
    featured: z.boolean().default(false),
    pillar: z.literal('cosmos'),
    externalLink: z.string().url().optional(),
    doi: z.string().optional(),
    institution: z.string().optional(),
    coauthors: z.array(z.string()).optional(),
  }),
});

const creativeCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['essay', 'audio', 'literature', 'collaboration']),
    tags: z.array(z.string()),
    abstract: z.string(),
    featured: z.boolean().default(false),
    pillar: z.literal('creative'),
    medium: z.string().optional(),
    collaborators: z.array(z.string()).optional(),
    externalLink: z.string().url().optional(),
  }),
});

const performanceCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['record', 'athletics', 'yoga', 'biomechanics']),
    tags: z.array(z.string()),
    abstract: z.string(),
    featured: z.boolean().default(false),
    pillar: z.literal('performance'),
    achievement: z.string().optional(),
    metric: z.string().optional(),
    certificateLink: z.string().url().optional(),
  }),
});

const researchCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['publication', 'discovery', 'preprint', 'project']),
    tags: z.array(z.string()),
    abstract: z.string(),
    featured: z.boolean().default(false),
    externalLink: z.string().url().optional(),
    doi: z.string().optional(),
    institution: z.string().optional(),
    coauthors: z.array(z.string()).optional(),
  }),
});

const awardCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['honor', 'record', 'essay', 'certification', 'ambassador']),
    tags: z.array(z.string()),
    description: z.string(),
    featured: z.boolean().default(false),
    issuer: z.string(),
    certificateLink: z.string().url().optional(),
  }),
});

const educationCollection = defineCollection({
  type: 'content',
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    field: z.string(),
    startDate: z.date(),
    endDate: z.date().optional(),
    status: z.enum(['current', 'completed']).default('current'),
    description: z.string().optional(),
    coursework: z.array(z.string()).optional(),
  }),
});

export const collections = {
  cosmos: cosmosCollection,
  creative: creativeCollection,
  performance: performanceCollection,
  research: researchCollection,
  awards: awardCollection,
  education: educationCollection,
};
