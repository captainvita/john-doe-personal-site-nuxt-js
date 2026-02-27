/**
 * Nuxt 3 Configuration
 * @see https://nuxt.com/docs/api/configuration/nuxt-config
 *
 * Deployed to Cloudflare Pages. Includes global SEO defaults
 * and security headers for production readiness.
 */
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ["nitro-cloudflare-dev"],

  /* ── Global <head> defaults ────────────────────────────── */
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'John Doe | Creative Technologist & Builder',
      meta: [
        { name: 'description', content: 'Portfolio of John Doe — a creative technologist building digital experiences with Vue.js, TypeScript, WebGL, and AI.' },
        { name: 'author', content: 'John Doe' },
        { name: 'robots', content: 'index, follow' },

        /* Open Graph */
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'John Doe | Creative Technologist & Builder' },
        { property: 'og:description', content: 'Portfolio of John Doe — a creative technologist building digital experiences with Vue.js, TypeScript, WebGL, and AI.' },
        { property: 'og:site_name', content: 'John Doe' },

        /* Twitter Card */
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'John Doe | Creative Technologist & Builder' },
        { name: 'twitter:description', content: 'Portfolio of John Doe — a creative technologist building digital experiences with Vue.js, TypeScript, WebGL, and AI.' },
      ],
      link: [
        { rel: 'canonical', href: 'https://johndoe.com' },
        /* Inter font — premium, highly legible sans-serif */
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap' },
      ],
    },
  },

  /* ── Deployment ────────────────────────────────────────── */
  nitro: {
    preset: "cloudflare_module",

    /* Security headers applied to every response */
    routeRules: {
      '/**': {
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
      },
    },

    cloudflare: {
      deployConfig: true,
      nodeCompat: true
    }
  },

  /* ── Styling ───────────────────────────────────────────── */
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
})