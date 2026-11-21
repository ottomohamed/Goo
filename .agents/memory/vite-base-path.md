---
name: Replit Vite base paths
description: Preserve workflow-provided Vite base values when supporting builds outside Replit.
---

When making a Replit Vite artifact buildable outside Replit, preserve a non-empty managed `BASE_PATH` as supplied and use `/` only when it is missing. Do not normalize the workflow value into a different slash format.

**Why:** Normalizing the managed value caused Vite to fail with `Invalid URL`; passing it through unchanged restored the artifact workflow.

**How to apply:** Add a fallback for external builds without changing a non-empty value from the Replit workflow.
