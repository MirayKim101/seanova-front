import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
    compatibilityDate: '2026-05-29',

    runtimeConfig: {
        bitrixApiBaseUrl: '',
    },
    devServer: {
        host: '0.0.0.0',
        port: 3000,
    },

    devtools: {
        enabled: true,
    },

    css: [
        '~/assets/styles/main.css',
    ],

    modules: [
      '@nuxt/image',
      '@peterbud/nuxt-query',
      '@pinia/nuxt',
      'pinia-plugin-persistedstate/nuxt',
      '@nuxt/eslint',
      'shadcn-nuxt',
    ],

    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
    shadcn: {
        prefix: '',
        componentDir: 'app/components/ui',
    },
    components: [
        {
            path: '~/components/app',
            pattern: '**/*.vue',
            pathPrefix: false,
        },
        {
            path: '~/components/icons',
            pattern: '**/*.vue',
            pathPrefix: false,
        },
    ],
})