/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        g1: "#1a1b35",
        g2: "#9f1ef2",
        g3: "#e937a8",
        gg1: "#1a1b36",
        gg2: "#8d19e8",
      },
    },
  },
  plugins: [],
}