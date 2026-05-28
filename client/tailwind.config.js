/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      spacing: {
      "1rem": "1rem",
      "2rem": "2rem",
      "3rem": "3rem",
      "4rem": "4rem",
      "6rem": "6rem",
    },
    },
  },
  plugins: [],
}

