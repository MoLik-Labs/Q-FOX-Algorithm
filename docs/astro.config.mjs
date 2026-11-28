// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages project site: https://moliklabs.github.io/Q-FOX-Algorithm/
// `base` must match the repository name so all asset URLs resolve under it.
const BASE = '/Q-FOX-Algorithm/';

// https://starlight.astro.build/reference/configuration/
export default defineConfig({
  site: 'https://moliklabs.github.io/Q-FOX-Algorithm',
  base: BASE,
  trailingSlash: 'ignore',
  // Allow the local preview host (and any proxy host) to serve the built site.
  server: {
    allowedHosts: true,
  },
  integrations: [
    starlight({
      title: 'Q-FOX',
      tagline: 'tài liệu thuật toán giải rubik — engine C, 5 cấp độ, sách tra lớp cuối',
      description:
        'Q-FOX Algorithm: tài liệu hoàn chỉnh về phương pháp giải rubik 3x3 — engine C kiểm chứng, 196 thuật toán, 5 cấp độ từ newbie đến bậc thầy, và sách tra lớp cuối optimal.',
      titleDelimiter: '·',
      lastUpdated: true,
      pagination: true,
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
      markdown: {
        headingLinks: true,
        shiki: {
          // Q-FOX brand: warm fox-orange accents on a calm dark ground.
          theme: 'github-dark',
          wrap: true,
        },
      },
      social: [
        {
          label: 'GitHub',
          href: 'https://github.com/MoLik-Labs/Q-FOX-Algorithm',
          icon: 'github',
        },
      ],
      editLink: {
        baseUrl:
          'https://github.com/MoLik-Labs/Q-FOX-Algorithm/edit/main/docs/src/content/docs/',
      },
      customCss: ['./src/styles/qfox.css'],
      sidebar: [
        {
          label: 'Bắt đầu',
          link: '/',
        },
        {
          label: 'Hướng dẫn',
          collapsed: false,
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        {
          label: 'Tham chiếu',
          collapsed: false,
          items: [{ autogenerate: { directory: 'reference' } }],
        },
      ],
    }),
  ],
});
