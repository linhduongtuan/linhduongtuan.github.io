import { defineConfig } from "astro/config";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";
import nimbus, { defineConfig as defineNimbusConfig } from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

const nimbusConfig = defineNimbusConfig({
  site: "https://linhduongtuan.github.io",
  title: "Linh T. Duong",
  description:
    "Lecturer at Hanoi University of Public Health. Researcher in computational biology, medical imaging AI, and infectious disease microbiology.",
  locale: "en",
  github: "https://github.com/linhduongtuan",
  socialImageAlt: "Linh T. Duong — personal academic website",
  sidebar: {
    items: [
      { label: "About", link: "/about" },
      { label: "CV", link: "/cv" },
      { label: "Publications", link: "/publications" },
      { label: "Research", link: "/research" },
      { label: "Teaching", link: "/teaching" },
      { label: "People", link: "/people" },
      {
        label: "News",
        items: [
          { label: "Overview", link: "/blog" },
          { label: "B. pseudomallei biology", link: "/blog/burkholderia-pseudomallei" },
          { label: "Melioidosis", link: "/blog/melioidosis" },
          { label: "Biomedical signal processing", link: "/blog/signal-processing" },
          { label: "AI in biomedical science", link: "/blog/ai-biomedical" },
        ],
      },
      {
        label: "Tiếng Việt",
        collapsed: true,
        items: [
          { label: "Giới thiệu", link: "/vi/about" },
          { label: "Lý lịch KH", link: "/vi/cv" },
          { label: "Nghiên cứu", link: "/vi/research" },
          { label: "Giảng dạy", link: "/vi/teaching" },
          { label: "Nhóm NC", link: "/vi/people" },
          { label: "Tin tức", link: "/vi/blog" },
        ],
      },
    ],
  },
});

export default defineConfig({
  output: "static",
  // Tailwind v4 via its Vite plugin (the integration Astro recommends for
  // Tailwind v4 — replaces the PostCSS plugin, which doesn't build under
  // Astro 7's Vite 8 bundler).
  vite: {
    plugins: [tailwindcss()],
  },
  // Hover-prefetch link targets so full-page navigations feel instant without
  // a client-side router.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    icon(),
    nimbus(nimbusConfig, {
      // Authoring rules are opt-in by design — your repo, your taste. The
      // two below are the load-bearing pair: frontmatter has to validate
      // against the content schema for the page to render properly, and
      // broken internal links are 404s for your readers. Add the others
      // (heading hierarchy, code-block language, style, etc.) when you're
      // ready to enforce them — see `nimbus-docs lint --help`.
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      // Wrap wide tables so they scroll instead of overflowing the page
      // (styled by `.nb-table-scroll` in src/styles/prose.css).
      markdown: {
        hastPlugins: [tableScroll()],
      },
    }),
  ],
});
