/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#2E7D32",
        secondary: "#66BB6A",
        accent: "#FBC02D",
        sky: "#4FC3F7",
        earth: "#8D6E63",
        dark: "#263238",
      },
    },
  },
  plugins: [],
}

