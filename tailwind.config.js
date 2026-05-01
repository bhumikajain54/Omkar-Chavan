/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#14F1D9",
        "accent-dark": "#00D9FF",
        dark: "#000000ff",
        light: "#ffffff"
      },
      fontFamily: {
        heading: ["Poppins", "Montserrat", "sans-serif"],
        body: ["Inter", "Open Sans", "sans-serif"]
      }
    }
  },
  plugins: [],
}