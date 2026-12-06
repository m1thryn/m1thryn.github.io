import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import pagefind from "astro-pagefind";
import { defineConfig } from "astro/config";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkMath from "remark-math";

// https://astro.build/config
export default defineConfig({
  site: "https://m1thryn.github.io",

  compressHTML: true,

  // The order of integrations is important here.
  integrations: [
    sitemap(),
    pagefind(),
    expressiveCode({
      themes: ["github-light", "github-dark"],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => (theme.type === "dark" ? ".dark" : false),
      plugins: [pluginLineNumbers(), pluginCollapsibleSections()],
      styleOverrides: {
        codeFontFamily:
          '"Ubuntu Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
      },
    }),
    mdx(),
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        rehypeKatex,
        rehypeSlug, // ToC adds IDs, but that happens too late for the autolink plugin.
        [
          rehypeAutolinkHeadings,
          {
            behavior: "prepend",
            headingProperties: {
              className: ["section-anchor"],
            },
            properties: {
              className: ["section-anchor-link"],
            },
          },
        ],
      ],
    }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },

  vite: {
    optimizeDeps: {
      // Serve the ESM pieces directly so visiting the 404 page late in dev works.
      exclude: ["ascii.rest"],
    },
    plugins: [tailwindcss()],
  },
});
