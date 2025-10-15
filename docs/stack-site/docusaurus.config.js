const versions = require('./versions.json')

module.exports = {
  title: 'Stack React JS',
  baseUrl: '/',
  url: '',
  favicon: 'img/favicon.ico',
  projectName: 'Stack React JS', // Usually your repo name.
  themeConfig: {
    disableDarkMode: true,
    navbar: {
      logo: {
        alt: 'Fondative',
        src: 'img/logo.ico',
        href: '/', // Default to `siteConfig.baseUrl`.
      },
      links: [
        {
          label: 'Documentation',
          to: 'docs/',
          position: 'left',
          items: [
            {
              label: versions[0],
              to: 'docs/',
            },
            ...versions.slice(1).map((version) => ({
              label: version,
              to: `docs/${version}/`,
            })),
          ],
        },
        {
          to: 'versions',
          label: `v${versions[0]}`,
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} Fondative.`,
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          // It is recommended to set document id as docs home page (`docs/` path).
          homePageId: 'setup',
          showLastUpdateAuthor: true,
          showLastUpdateTime: false,
          sidebarPath: require.resolve('./sidebars.js'),
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
}
