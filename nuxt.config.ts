// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxt/a11y",
    "@nuxt/eslint",
    "@nuxt/hints",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/ui",
    "@nuxthub/core",
    "nuxt-security",
    "@vueuse/nuxt",
    "@vesp/nuxt-fontawesome",
    "@pinia/nuxt",
    "@nuxtjs/seo",
    "@nuxtjs/algolia",
    "@nuxtjs/cloudinary",
  ],
  devServer: {
    host: "0.0.0.0",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["~/assets/css/main.css"],
  image: {},
  app: {
    head: {
      htmlAttrs: { lang: "en-US", dir: "ltr" },
      bodyAttrs: { class: "my-style" },
      meta: [],
      link: [],
    },
  },
  site: {
    url: "https://nuxt-bnb.com",
    name: "Nuxt BNB",
    description: "",
    defaultLocale: "en-US",
  },
  algolia: {},
  // cloudinary: {
  //   cloudName: "root",
  //   apiKey: "963427613987127",
  //   analytics: true,
  //   url: "cloudinary://963427613987127:pC1BDnOoU4aXw3UUornX9_DbCnQ@djdwhbjii",
  // },
});
