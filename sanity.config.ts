"use client";

/**
 * Sanity Studio config. Used by the embedded Studio at /studio
 * (app/studio/[[...tool]]/page.tsx) and by `npx sanity deploy`.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemas";
import { dataset, projectId, studioBasePath } from "./sanity/env";

export default defineConfig({
  name: "creators-touch",
  title: "Creators Touch Global",
  projectId,
  dataset,
  basePath: studioBasePath,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
