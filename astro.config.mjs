import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel({ imageService: true }),
  integrations: [tailwind()],
  site: 'https://www.ritjiishaku.com',
  // Allow optimized <Image> / image() calls for CMS-supplied remote images.
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'drive.google.com' },
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
  redirects: {
    '/works/ai-automation': '/works/product-engineering',
  },
});
