// https://nuxt.com/docs/api/configuration/nuxt-config
import { existsSync } from "node:fs";

// mkcert certs in the project root switch the dev server to https (the Storyblok
// visual editor needs it). Without them, `npm run dev` stays on plain http.
const hasLocalCert = existsSync("localhost-key.pem") && existsSync("localhost.pem");

const siteName = "Gray Knight";
const siteUrl = "https://grayknightchess.com"; // TODO: confirm domain
const siteDescription =
  "Chess in coastal Georgia. Tournaments, lessons, and learning resources with National Master Donny Gray, for players of every generation.";
const siteImage = `${siteUrl}/images/og-image.png`;

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  devServer: hasLocalCert
    ? { https: { key: "localhost-key.pem", cert: "localhost.pem" } }
    : {},
  ssr: false,
  nitro: {
    preset: "static",
  },

  app: {
    head: {
      title: siteName,
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: siteDescription },
        // Open Graph
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: siteName },
        { property: "og:title", content: siteName },
        { property: "og:description", content: siteDescription },
        { property: "og:image", content: siteImage },
        { property: "og:url", content: siteUrl },
        // Twitter Card
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: siteName },
        { name: "twitter:description", content: siteDescription },
        { name: "twitter:image", content: siteImage },
      ],
      link: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
    },
  },

  modules: ["@storyblok/nuxt", "@nuxtjs/tailwindcss", "@nuxt/fonts"],

  css: ["~/assets/css/main.css"],

  fonts: {
    families: [
      {
        name: "Source Serif 4",
        provider: "google",
        weights: [400, 500, 600],
        styles: ["normal", "italic"],
      },
      {
        name: "Inter",
        provider: "google",
        weights: [400, 500, 600, 700],
      },
    ],
  },

  storyblok: {
    accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
    bridge: true,
    devtools: true,
    apiOptions: {
      region: process.env.STORYBLOK_REGION || "eu",
    },
  },

  components: {
    dirs: ["~/components", { path: "~/storyblok", global: true }],
  },

  runtimeConfig: {
    public: {
      siteName,
      siteUrl,
      siteDescription,
      siteImage,
      storyblokVersion: process.env.STORYBLOK_VERSION || "draft",
    },
  },
});
