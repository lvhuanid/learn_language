import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "learn_language",
  description: "japanese",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/N5' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: '001', link: '/class/001' },
          { text: '002', link: '/class/002' },
          { text: '003', link: '/class/003' },
          { text: '004', link: '/class/004' },
          { text: '005', link: '/class/005' },
          { text: '006', link: '/class/006' },
          { text: '007', link: '/class/007' },
          { text: '008', link: '/class/008' },
          { text: '009', link: '/class/009' },
          { text: '010', link: '/class/010' },
          { text: '011', link: '/class/011' },
          { text: '012', link: '/class/012' },
          { text: '013', link: '/class/013' },
          { text: '014', link: '/class/014' },
        ]
      }
    ],

    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    // ]
  }
})
