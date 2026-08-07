/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0B1226",
        brand: "#1F6BFF",
        glow: "#4DA3FF",
        text: "#F5F7FA",
        muted: "#9AA7B8",
        border: "#1F2F49",
      },
      fontFamily: {
        sans: ["Myriad Pro", "system-ui", "sans-serif"],
        display: ["Myriad Pro", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero": "72px",
        "subtitle": "26px",
        "body": "18px",
      },
    },
  },
  plugins: [],
}