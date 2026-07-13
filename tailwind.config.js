/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@amigo/amigo-form-renderer/**/*.{js,mjs}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}