/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2E2E2E",
                secondary: "#505050",
                accent: "#A9A9A9",
                background: "#F5F5F5",
            },
        },
    },
    plugins: [],
}
