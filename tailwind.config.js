/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF7A18",
        brandBlue: "#2B6CB0",
        surface: "#F7F7F7",
        textColor: " #1F2937",
      },
    },
  },
  plugins: [],
};
