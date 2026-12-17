// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';

/** @param {string} label @param {string} slug */
const s = (label, slug) => ({ label, slug });

export default defineConfig({
  site: 'https://arkhestra.com',
  output: 'static',
  // Legal text lives in the docs; the short site URLs point there.
  redirects: { '/terms': '/docs/terms/', '/privacy': '/docs/privacy/' },
  integrations: [
    starlight({
      // Fails the build on broken links inside the docs. Site pages outside Starlight are allowed.
      plugins: [
        starlightLinksValidator({ exclude: ['/', '/#contact', '/blog/', '/brand/**'] }),
        // /llms.txt, /llms-full.txt and /llms-small.txt from the docs.
        starlightLlmsTxt({ projectName: 'Arkhestra' }),
      ],
      description: 'Web3 social trading, tickets and launchpad.',
      title: 'Arkhestra Docs',
      logo: { src: './src/assets/logo.svg', alt: 'Arkhestra' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/starlight.css'],
      social: [{ icon: 'x.com', label: 'X', href: 'https://x.com/arkhestraapp' }],
      // Dark only: no theme switch, theme forced to dark.
      components: {
        Head: './src/components/Head.astro',
        ThemeProvider: './src/components/DarkTheme.astro',
        ThemeSelect: './src/components/Empty.astro',
        SocialIcons: './src/components/HeaderLinks.astro',
      },
      lastUpdated: false,
      // The site's own 404 (src/pages/404.astro) serves every path, docs included.
      disable404Route: true,
      // Starlight already adds canonical, og:title/description/type/url and the twitter card.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://arkhestra.com/og-docs.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://arkhestra.com/og-docs.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#000000' } },
      ],
      sidebar: [
        { label: 'Getting started', items: [s('Introduction', 'docs'), s('Quick start', 'docs/quick-start'), s('Sign in and wallets', 'docs/accounts')] },
        {
          label: 'Core concepts',
          items: [
            s('The feed and posts', 'docs/feed'), s('Tickets', 'docs/tickets'), s('Ticket pricing', 'docs/pricing'),
            s('Fees', 'docs/fees'), s('Copy trading', 'docs/copy'), s('Auto-copy', 'docs/auto-copy'),
            s('Holders Chat', 'docs/holders-chat'), s('Launchpad and holder share', 'docs/launchpad'),
            s('Earnings and claims', 'docs/earnings'), s('Referrals', 'docs/referrals'),
          ],
        },
        { label: 'Safety', items: [s('Auto-sign and spend limits', 'docs/auto-sign'), s('Risk controls', 'docs/risk'), s('Security and audits', 'docs/security')] },
        { label: 'Networks', items: [s('Supported networks', 'docs/networks'), s('Cross-chain buy', 'docs/cross-chain')] },
        {
          label: 'Developers',
          items: [
            s('Architecture', 'docs/architecture'), s('Smart contracts', 'docs/contracts'),
            { label: 'Contract addresses', slug: 'docs/addresses', badge: { text: 'TESTNET', variant: 'default' } },
          ],
        },
        { label: 'Resources', items: [s('FAQ', 'docs/faq'), s('Glossary', 'docs/glossary'), s('Brand kit', 'docs/brand'), s('Changelog', 'docs/changelog')] },
        { label: 'Legal', items: [s('Terms of use', 'docs/terms'), s('Privacy policy', 'docs/privacy'), s('Risk disclosure', 'docs/risk-disclosure')] },
      ],
    }),
  ],
});
