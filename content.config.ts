import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
    collections: {
        content: defineCollection({
            type: 'page',
            source: '**/*.md',
            schema: z.object({
                title: z.string(),
                role: z.string().optional(),
                tagline: z.string().optional(),
                date: z.string().optional(),
                description: z.string().optional()
            })
        })
    }
})
