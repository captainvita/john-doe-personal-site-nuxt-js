<script setup lang="ts">
/**
 * index.vue — Single-page portfolio for John Doe.
 *
 * Sections: Hero → Vision → Experience → Education → Stack → Log → Contact
 *
 * Data is pulled from Nuxt Content collections defined in content.config.ts.
 * SVG icons are hardcoded strings (safe for v-html — never user-supplied).
 */
import { ref } from 'vue'

/* ── Page-level SEO (supplements global defaults in nuxt.config.ts) ── */
useSeoMeta({
  title: 'John Doe | Creative Technologist & Builder',
  ogTitle: 'John Doe | Creative Technologist & Builder',
  description:
    'Portfolio of John Doe — a creative technologist building digital experiences with Vue.js, TypeScript, WebGL, and AI.',
  ogDescription:
    'Portfolio of John Doe — a creative technologist building digital experiences with Vue.js, TypeScript, WebGL, and AI.',
})

/* ── Structured data for search engines (JSON-LD Person schema) ────── */
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'John Doe',
        jobTitle: 'Creative Technologist',
        url: 'https://johndoe.com',
        sameAs: [],
        knowsAbout: ['Vue.js', 'TypeScript', 'WebGL', 'Three.js', 'AI', 'Design Systems'],
      }),
    },
  ],
})

/* ── Data fetching ───────────────────────────────────────────────────── */

/** Main page content (content/index.md) */
const { data: home } = await useAsyncData('home', () =>
  queryCollection('content').path('/').first(),
) as any

/** Blog posts displayed in the "06 / LOG" section — only items under /blog/ */
const { data: logPosts } = await useAsyncData('log', () =>
  queryCollection('content').where('path', 'LIKE', '/blog/%').all(),
) as any

/* ── Static data ─────────────────────────────────────────────────────── */

/** External profile links rendered in the footer */
const socialLinks = [
  { name: 'LinkedIn', url: '#', icon: 'linkedin' },
  { name: 'GitHub', url: '#', icon: 'github' },
  { name: 'SubStack', url: '#', icon: 'substack' },
  { name: 'Instagram', url: '#', icon: 'instagram' },
] as const

/** Section anchors kept for internal use (scroll-margin via CSS) */

/**
 * Inline SVG path data keyed by icon name.
 * SECURITY NOTE: These strings are developer-controlled constants,
 * so using v-html to render them is safe (no XSS risk).
 */
const icons: Record<string, string> = {
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />',
  github:
    '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />',
  substack:
    '<path d="M12 21.25V18H4.75V21.25H12ZM19.25 18H12V21.25H19.25V18ZM20 6.5C20 3.46 17.54 1 14.5 1H9.5C6.46 1 4 3.46 4 6.5V14.75H20V6.5Z" />',
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />',
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

/** Format an ISO date string into a human-readable label, e.g. "Oct 12, 2025" */
function formatDate(raw: string): string {
  return new Date(raw).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/** Resolve the date from a content post (handles both top-level and meta) */
function getPostDate(post: any): string | null {
  return post.date || post.meta?.date || null
}

/* ── UI state ────────────────────────────────────────────────────────── */

const showToast = ref(false)

/** Copy the contact email to clipboard and show a brief toast notification */
function copyEmail(): void {
  navigator.clipboard.writeText('hello@johndoe.com')
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}
</script>

<template>
  <div v-if="home" class="max-w-2xl mx-auto px-6 py-20 lg:py-32 antialiased font-sans">

    <!-- ════════════════════════════════════════════════════════
         Hero Section
         ════════════════════════════════════════════════════════ -->
    <header id="hero" class="mb-20">
      <p class="text-xs tracking-[0.4em] font-bold text-gray-600 mb-6 uppercase">
        {{ home.role || 'CREATIVE TECHNOLOGIST' }}
      </p>
      <h1 class="text-7xl font-extrabold tracking-tight mb-10 leading-none bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent inline-block pb-2 pr-1">
        John Doe
      </h1>
      <p class="text-xl text-gray-600 font-medium leading-relaxed">
        Building digital experiences with
        <span class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold">purpose</span>
        and
        <span class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold">precision</span>.
      </p>
    </header>

    <!-- ════════════════════════════════════════════════════════
         Main Content Sections
         ════════════════════════════════════════════════════════ -->
    <main class="space-y-20">

      <!-- 01 / VISION ─────────────────────────────────────── -->
      <section id="vision" class="space-y-6">
        <h2 class="text-xs tracking-[0.3em] font-bold text-accent uppercase">01 / VISION</h2>
        <p class="text-lg leading-relaxed text-gray-700 font-medium italic">
          I merge art with engineering to build digital experiences that feel alive.
          Currently exploring the intersection of AI, design systems, and human-computer interaction.
        </p>
      </section>

      <!-- 02 / EXPERIENCE ─────────────────────────────────── -->
      <section id="experience" class="space-y-8">
        <h2 class="text-xs tracking-[0.3em] font-bold text-accent uppercase">02 / EXPERIENCE</h2>
        <div class="space-y-4">
          <article class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <time class="text-[9px] font-bold text-gray-500 mb-3 uppercase tracking-wider block">2023 – Present</time>
            <h3 class="text-xl font-bold text-gray-900">Lead Interactive Engineer</h3>
            <p class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold mt-1 mb-4 inline-block">Future Labs</p>
            <p class="text-gray-600 text-sm leading-relaxed">
              Pioneering spatial web experiences and high-performance design systems for decentralized platforms.
            </p>
          </article>
          <article class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <time class="text-[9px] font-bold text-gray-500 mb-3 uppercase tracking-wider block">2021 – 2023</time>
            <h3 class="text-xl font-bold text-gray-900">Senior Developer</h3>
            <p class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold mt-1 mb-4 inline-block">Tech Innovations Inc.</p>
            <p class="text-gray-600 text-sm leading-relaxed">
              Architected a modular frontend architecture that scaled to millions of users.
            </p>
          </article>
        </div>
      </section>

      <!-- 03 / EDUCATION ──────────────────────────────────── -->
      <section id="education" class="space-y-8">
        <h2 class="text-xs tracking-[0.3em] font-bold text-accent uppercase">03 / EDUCATION</h2>
        <div class="space-y-4">
          <article class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <time class="text-[9px] font-bold text-gray-500 mb-3 uppercase tracking-wider block">2019 – 2021</time>
            <h3 class="text-xl font-bold text-gray-900">University of Design &amp; Tech</h3>
            <p class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold mt-1 mb-4 inline-block">M.Sc. in Human-Computer Interaction</p>
            <p class="text-gray-600 text-sm leading-relaxed">
              Specialized in interactive systems and cognitive ergonomics.
            </p>
          </article>
          <article class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <time class="text-[9px] font-bold text-gray-500 mb-3 uppercase tracking-wider block">2015 – 2019</time>
            <h3 class="text-xl font-bold text-gray-900">State Institute of Engineering</h3>
            <p class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold mt-1 mb-4 inline-block">B.Sc. in Computer Science</p>
            <p class="text-gray-600 text-sm leading-relaxed">
              Foundation in software engineering, algorithms, and visualization.
            </p>
          </article>
        </div>
      </section>

      <!-- 04 / STACK ──────────────────────────────────────── -->
      <section id="stack" class="space-y-8">
        <h2 class="text-xs tracking-[0.3em] font-bold text-accent uppercase">04 / STACK</h2>
        <ul class="flex flex-wrap gap-3 list-none p-0" aria-label="Technology stack">
          <li
            v-for="skill in ['Vue.js 3', 'TypeScript', 'WebGL', 'Three.js', 'Framer Motion', 'Node.js', 'System Design']"
            :key="skill"
            class="px-5 py-2.5 bg-[#f3f4f6] text-gray-700 rounded-full text-sm font-bold hover:bg-[#e0e7ff] hover:text-accent transition-all duration-300 cursor-default"
          >
            {{ skill }}
          </li>
        </ul>
      </section>

      <!-- 05 / PROJECTS ──────────────────────────────────── -->
      <section id="projects" class="space-y-8">
        <h2 class="text-xs tracking-[0.3em] font-bold text-accent uppercase">05 / PROJECTS</h2>
        <div class="space-y-4">

          <!-- Sample project — replace with your real projects -->
          <article class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group">
            <div class="flex items-start justify-between gap-4">
              <div class="space-y-1 flex-1">
                <p class="text-[9px] font-bold text-gray-500 uppercase tracking-wider">2024 — Web App</p>
                <h3 class="text-xl font-bold text-gray-900">Project Alpha</h3>
                <p class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold inline-block">React · TypeScript · Supabase</p>
              </div>
              <!-- External link arrow —  hidden until hover -->
              <a
                href="https://example.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Project Alpha"
                class="shrink-0 mt-1 text-gray-300 group-hover:text-accent transition-colors duration-300"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed mt-4">
              A brief description of what this project does and the problem it solves.
            </p>
          </article>

          <article class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group">
            <div class="flex items-start justify-between gap-4">
              <div class="space-y-1 flex-1">
                <p class="text-[9px] font-bold text-gray-500 uppercase tracking-wider">2023 — Open Source</p>
                <h3 class="text-xl font-bold text-gray-900">Project Beta</h3>
                <p class="bg-gradient-to-r from-[#5e03fc] to-[#8803fc] bg-clip-text text-transparent font-bold inline-block">Vue.js · WebGL · Three.js</p>
              </div>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Project Beta"
                class="shrink-0 mt-1 text-gray-300 group-hover:text-accent transition-colors duration-300"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed mt-4">
              An interactive 3D visualisation tool exploring spatial data relationships.
            </p>
          </article>

        </div>
      </section>

      <!-- 06 / LOG ────────────────────────────────────────── -->
      <section id="log" class="space-y-10">
        <h2 class="text-xs tracking-[0.3em] font-bold text-accent uppercase">06 / LOG</h2>
        <div class="space-y-4">
          <article
            v-for="post in logPosts"
            :key="post.path"
            class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div class="space-y-2 mb-4">
              <time
                v-if="getPostDate(post)"
                class="text-[9px] font-bold text-gray-400 uppercase tracking-widest block"
              >
                {{ formatDate(getPostDate(post)!) }}
              </time>
              <h3 class="text-xl font-bold text-gray-900 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#5e03fc] hover:to-[#8803fc] transition-all duration-300 cursor-pointer inline-block">
                {{ post.title }}
              </h3>
            </div>
            <div class="prose prose-sm prose-slate max-w-none prose-p:leading-relaxed prose-li:my-1 text-gray-600">
              <ContentRenderer :value="post" />
            </div>
          </article>
        </div>
      </section>
    </main>

    <!-- ════════════════════════════════════════════════════════
         Footer / Contact
         ════════════════════════════════════════════════════════ -->
    <footer id="contact" class="mt-16 pt-10 border-t border-gray-100 flex flex-col items-center pb-12">
      <div class="flex flex-col items-center space-y-6">
        <p class="text-xs tracking-[0.4em] font-bold text-gray-400 uppercase">GET IN TOUCH</p>
        <button
          aria-label="Copy email address to clipboard"
          @click="copyEmail"
          class="text-3xl font-bold text-gray-900 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#5e03fc] hover:to-[#8803fc] transition-all duration-300 relative group"
        >
          hello@johndoe.com
          <span class="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-[#5e03fc] to-[#8803fc] transition-all duration-500 group-hover:w-full" aria-hidden="true"></span>
        </button>
        <nav aria-label="Social links" class="flex items-center gap-8 pt-4">
          <a
            v-for="link in socialLinks"
            :key="link.name"
            :href="link.url"
            :title="link.name"
            :aria-label="link.name"
            rel="noopener noreferrer"
            target="_blank"
            class="text-gray-400 hover:text-[#5e03fc] hover:scale-110 transition-all duration-300"
          >
            <!-- SAFE: v-html renders developer-hardcoded SVGs, not user input -->
            <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true" v-html="icons[link.icon]"></svg>
          </a>
        </nav>
      </div>
      <div class="mt-12 text-center">
        <p class="text-gray-500 text-[10px] font-bold tracking-widest uppercase">&copy; 2026 John Doe</p>
      </div>
    </footer>

    <!-- Toast notification for email copy confirmation -->
    <Transition name="fade">
      <div
        v-if="showToast"
        role="status"
        aria-live="polite"
        class="fixed bottom-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest shadow-2xl z-50"
      >
        Email copied to clipboard!
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* Toast enter/leave animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translate(-50%, 20px);
}

/* Tight negative tracking on the hero name */
h1 {
  letter-spacing: -0.05em;
}

/* Smooth scroll offset for anchor links */
section {
  scroll-margin-top: 100px;
}
</style>
