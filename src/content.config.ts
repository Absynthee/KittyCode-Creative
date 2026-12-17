import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      description: z.string(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string().optional(),

      liveUrl: z.string().url().optional(),
      year: z.number().optional(),
      tags: z.array(z.string()).default([]),
      services: z.array(z.string()).default([]),
      tech: z.array(z.string()).default([]),

      testimonial: z
        .object({
          quote: z.string(),
          author: z.string(),
        })
        .optional(),

      order: z.number().default(0),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      excerpt: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),

      cover: image(),
      coverAlt: z.string().default(""),
      banner: image().optional(),
      bannerAlt: z.string().default(""),

      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, blog };
