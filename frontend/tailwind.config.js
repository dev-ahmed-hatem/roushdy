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
                    DEFAULT: "#16a34a",
                    50: "#f0fdf5",
                    100: "#dcfce8",
                    200: "#bbf7d1",
                    300: "#86efad",
                    400: "#4ade81",
                    500: "#22c55e",
                    600: "#16a34a",
                    700: "#15803c",
                    800: "#166533",
                    900: "#14532b",
                    950: "#052e14",
                },
            },
        },
    },
    plugins: [],
};
