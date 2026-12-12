import { readdirSync } from "node:fs";
import svgLoader from "vite-svg-loader";

const articleRoutes = readdirSync("./content/articles")
  .filter((file) => file.endsWith(".md"))
  .map((file) => `/blog/${file.replace(/\.md$/, "")}`);

const apiUrl =
  "https://script.google.com/macros/s/AKfycbyadFq3Dre4OqZJf_0NcJ3qXRbdkFn1FFwUOAo2KX0YH8M3ICs7tR0D6FBMEUzts3E3/exec";

export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: "2026-12-12",
  runtimeConfig: {
    public: {
      apiUrl,
    },
  },
  app: {
    head: {
      title: "personal-website",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { key: "description", name: "description", content: "" },
        { name: "format-detection", content: "telephone=no" },
        { name: "msvalidate.01", content: "F34B5529CB256A10F983DCA266F526FB" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      script: [
        {
          src: "https://www.googletagmanager.com/gtag/js?id=G-40P7NL2EGP",
          async: true,
        },
        {
          src: "https://cdn.counter.dev/script.js",
          "data-utcoffset": "2",
          "data-id": "03bd5925-48e2-4d33-ae59-d66aaf6acba0",
          async: true,
          defer: true,
        },
        {
          src: "https://analytics.ahrefs.com/analytics.js",
          "data-key": "XdD5VsqZhvDClf06D7i78g",
          async: true,
        },
        {
          src: "/js/clarity.js",
          async: true,
        },
      ],
    },
  },
  modules: ["@nuxt/content", "@nuxt/image", "@nuxtjs/tailwindcss"],
  tailwindcss: {
    cssPath: "~/assets/css/main.css",
    configPath: "tailwind.config.js",
    viewer: false,
  },
  // Static hosting cannot run the image optimizer. Keep the original src.
  image: {
    provider: "none",
  },
  content: {
    highlight: {
      theme: "dracula",
      preload: ["js", "ts", "bash", "json", "html", "css", "vue", "md"],
    },
  },
  router: {
    options: {
      linkActiveClass: "nuxt-link-active",
      linkExactActiveClass: "nuxt-link-exact-active",
    },
  },
  vite: {
    plugins: [
      svgLoader({
        defaultImport: "url",
      }),
    ],
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/", "/portfolio", "/meet", "/hobbies", "/blog", ...articleRoutes],
    },
  },
});
