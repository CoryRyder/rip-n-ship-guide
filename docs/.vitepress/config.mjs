import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Rip N Ship Guide',
  description: 'The complete player and creator guide for Rip N Ship.',
  base: '/rip-n-ship-guide/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://coryryder.github.io/rip-n-ship-guide/'
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/rip-n-ship-guide/images/rip-n-ship-logo.png' }],
    ['meta', { name: 'theme-color', content: '#09070f' }],
    ['meta', { property: 'og:title', content: 'Rip N Ship Player Guide' }],
    ['meta', { property: 'og:description', content: 'Learn every part of Rip N Ship, from your first pack to Creator Studio.' }],
    ['meta', { property: 'og:image', content: 'https://coryryder.github.io/rip-n-ship-guide/images/guide-hero.png' }]
  ],
  themeConfig: {
    logo: '/images/rip-n-ship-logo.png',
    siteTitle: 'RIP N SHIP GUIDE',
    search: { provider: 'local' },
    nav: [
      { text: 'Start Playing', link: '/getting-started' },
      { text: 'Gameplay', link: '/gameplay-loop' },
      { text: 'Workshop', link: '/workshop' },
      { text: 'Mod API', link: '/mod-api' },
      { text: 'Creator Studio', link: '/creator-studio/' },
      { text: 'Help', link: '/troubleshooting' }
    ],
    sidebar: [
      {
        text: 'Welcome',
        collapsed: false,
        items: [
          { text: 'Guide Home', link: '/' },
          { text: 'Getting Started', link: '/getting-started' },
          { text: 'Controls & Hints', link: '/controls' }
        ]
      },
      {
        text: 'Playing the Game',
        collapsed: false,
        items: [
          { text: 'Core Gameplay Loop', link: '/gameplay-loop' },
          { text: 'Packs & Card Care', link: '/packs-and-card-care' },
          { text: 'Collection, Binder & Displays', link: '/collection' },
          { text: 'CardBay & Economy', link: '/cardbay-economy' },
          { text: 'Grading', link: '/grading' },
          { text: 'Stream Mode', link: '/stream-mode' },
          { text: 'Saving & Save Slots', link: '/saving' }
        ]
      },
      {
        text: 'Customize',
        collapsed: false,
        items: [
          { text: 'Workshop & Mods', link: '/workshop' },
          { text: 'Mod API (0.8.18)', link: '/mod-api' },
          { text: 'Settings & Custom Rooms', link: '/settings' }
        ]
      },
      {
        text: 'Creator Studio',
        collapsed: false,
        items: [
          { text: 'Creator Studio Overview', link: '/creator-studio/' },
          { text: 'Complete Card Set Guide', link: '/creator-studio/card-sets' },
          { text: 'Odds, Slots & Pools', link: '/creator-studio/odds-slots-pools' },
          { text: 'Publishing & Backups', link: '/creator-studio/publishing' }
        ]
      },
      {
        text: 'Help',
        collapsed: false,
        items: [
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Glossary', link: '/glossary' }
        ]
      }
    ],
    outline: { level: [2, 3], label: 'On this page' },
    editLink: {
      pattern: 'https://github.com/CoryRyder/rip-n-ship-guide/edit/main/docs/:path',
      text: 'Improve this guide on GitHub'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/CoryRyder/rip-n-ship-guide' }
    ],
    docFooter: { prev: 'Previous guide', next: 'Next guide' },
    footer: {
      message: 'Official player documentation for Rip N Ship. Community card art and grading add-ons belong to their respective creators.',
      copyright: 'Rip N Ship Player Guide'
    }
  }
})
