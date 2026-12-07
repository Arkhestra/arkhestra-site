import type { Loader } from 'astro/loaders';

// Local, empty loader. A later step swaps this file for a Supabase loader that runs at build time.
// Each entry it stores must match the `blog` schema in src/content.config.ts.
export function blogLoader(): Loader {
  return {
    name: 'blog-local',
    load: async ({ store }) => {
      store.clear();
    },
  };
}
