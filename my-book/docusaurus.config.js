/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'My AI-Driven Book',
  tagline: 'Built with RAG and Docusaurus',
  url: 'https://Alihamza400.github.io',
  baseUrl: '/Hackathon1_Book/',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  organizationName: 'Alihamza400', 
  projectName: 'Hackathon1_Book',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/', // This makes your book chapters the homepage!
        },
        blog: false, // Disabling blog for the hackathon
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'AI Book',
        logo: {
          alt: 'AI Book Logo',
          src: 'img/docusaurus.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Chapters',
          },
        ],
      },
    }),
};

export default config;