import defaultTheme from "tailwindcss/defaultTheme";

export default {
    content: ["./index.html", "./politica-de-cookies/index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                paper: "#e3eff4",
            },
            fontFamily: {
                sans: ['"Archivo Variable"', ...defaultTheme.fontFamily.sans],
            },
        },
    },
    plugins: [],
}
