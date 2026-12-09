import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const ideias = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/ideias" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    example: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { ideias };
