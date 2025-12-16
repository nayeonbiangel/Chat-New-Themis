/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // ← garante que React seja escaneado
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}