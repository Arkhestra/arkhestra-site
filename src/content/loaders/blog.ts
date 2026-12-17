import { glob, type Loader } from 'astro/loaders';

// Local loader: one Markdown file per post in src/content/blog/. The file name is the slug.
// M9 swaps this file for a Supabase loader that runs at build time.
// Each entry must match the `blog` schema in src/content.config.ts.
export function blogLoader(): Loader {
  return glob({ pattern: '*.md', base: './src/content/blog' });
}
