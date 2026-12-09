import { createClient } from "@sanity/client";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Sem projeto Sanity configurado, o site usa as receitas de exemplo (seed/seed.json).
export const hasSanity = Boolean(projectId);

export const client = hasSanity
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-01-01",
      useCdn: false,
    })
  : null;
