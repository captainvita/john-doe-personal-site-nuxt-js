<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}
</script>

<template>
  <div class="min-h-screen bg-background p-8">
    <div class="max-w-3xl mx-auto">
      <NuxtLink to="/" class="text-accent hover:text-[#5caad1] transition-colors duration-300 mb-8 inline-block">← Back to Home</NuxtLink>
      
      <article v-if="page" class="bg-white rounded-lg shadow-sm p-8 md:p-12">
        <header class="mb-8 border-b border-gray-100 pb-8">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ page.title }}</h1>
          <p class="text-gray-500">{{ page.description }}</p>
          <div v-if="page.date" class="mt-4 text-sm text-gray-400">
            {{ new Date(page.date).toLocaleDateString() }}
          </div>
        </header>
        
        <div class="prose prose-slate max-w-none">
          <ContentRenderer :value="page" />
        </div>
      </article>
      
      <div v-else class="text-center py-20">
        <p class="text-gray-500">Loading post...</p>
      </div>
    </div>
  </div>
</template>
