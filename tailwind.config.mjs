/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#e8eaf0',
          blobBlue: '#8090d0',
          blobOrange: '#f0b870',
          blobPink: '#e8a0b0',
          btnGold: '#d4a060',
          btnLavender: '#c0a8d8',
          link: '#7878c8',
          heading: '#1a1a2a',
          body: '#4a4a5a',
          footerBg: '#e2d8ec',
          navBg: '#ffffff',
          featurePink: '#e8a0b0',
          featureGreen: '#90c878',
          featurePurple: '#9090c8',
        }
      },
      fontFamily: {
        candal: ['Candal', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        opensans: ['"Open Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
