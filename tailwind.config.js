/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      colors: {
        cafe: {
          50: "#faf8f5", 100: "#f2ede5", 200: "#e4d9c8", 300: "#d4c2a8",
          400: "#c4a882", 500: "#b8926a", 600: "#a67b52", 700: "#8a6344",
          800: "#71513a", 900: "#5d4432", 950: "#312318",
        },
      },
    },
  },
  plugins: [],
}

