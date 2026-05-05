/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg:       "#0B0D17",
        surface:  "#151828",
        surface2: "#1E2135",
        primary:  "#7C6FF7",
        cyan:     "#3DD6F5",
        gold:     "#FFB344",
        success:  "#34D399",
        muted:    "#6E6B90",
        soft:     "#A8A4E8",
      },
    },
  },
  plugins: [],
};
