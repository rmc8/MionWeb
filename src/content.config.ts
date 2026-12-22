import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const docsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  section: z.string().default("Guide"),
  order: z.number().default(100),
  draft: z.boolean().default(false),
});

const releasesSchema = z.object({
  version: z.string(),
  date: z.string(),
  url: z.string().url(),
  summary: z.string(),
  draft: z.boolean().default(false),
});

const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: docsSchema,
});

const releases = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/releases" }),
  schema: releasesSchema,
});

export const collections = {
  docs,
  releases,
};
