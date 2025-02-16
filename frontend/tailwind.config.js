/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cairo: ["cairo"],
      },
      colors: {
        primary: {
          50: "#f7f4ef",
          100: "#ebe5d6",
          200: "#d9caaf",
          300: "#c3a981",
          400: "#b28c5d",
          500: "#a3794f",
          600: "#865e40",
          700: "#704b38",
          800: "#5f4034",
          900: "#533830",
          950: "#2f1e19",
          DEFAULT: "#865e40",
        },
      },
    },
  },
  plugins: [],
};
