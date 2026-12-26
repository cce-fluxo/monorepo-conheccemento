// Tokens compartilhados com o web: packages/config/tailwind/tokens.js
const { colors, radius, fontFamily } = require('@repo/config/tokens');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui-native/src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      borderRadius: radius,
      fontFamily,
    },
  },
};
