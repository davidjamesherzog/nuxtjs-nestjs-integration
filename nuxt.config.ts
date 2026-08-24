const apiTarget = process.env.NUXT_API_TARGET ?? 'http://localhost:4000';

export default defineNuxtConfig({
  srcDir: 'client/app/',
  dir: {
    public: '../../client/static'
  },
  compatibilityDate: '2026-08-24',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Nuxt + Nest integration',
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'description', content: 'Nuxt 4 and NestJS 11 integration' }],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },
  routeRules: {
    '/api/**': { proxy: `${apiTarget}/api/**` }
  },
  typescript: {
    typeCheck: true,
    tsConfig: {
      exclude: ['../../server/**/*']
    }
  }
});
