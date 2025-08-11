/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/screens/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        manrope: [
          'Manrope-Bold',
          'Manrope-ExtraBold',
          'Manrope-ExtraLight',
          'Manrope-Light',
          'Manrope-Medium',
          'Manrope-Regular',
          'Manrope-SemiBold',
        ],
      },
      colors: {},
    },
  },
  plugins: [],
};
