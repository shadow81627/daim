import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    ssr: true,
    theme: {
      themes: {
        light: {
          dark: false,
          colors: { primary: '#1a1a1a', secondary: '#424242' },
          // 0.87 x 0.6 rendered subtitles at #7a7a7a (4.29:1, below WCAG AA).
          variables: { 'medium-emphasis-opacity': 0.7 },
        },
        dark: {
          colors: { primary: '#1a1a1a', secondary: '#424242' },
        },
      },
    },
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: {
        mdi,
      },
    },
  });

  nuxtApp.vueApp.use(vuetify);
});
