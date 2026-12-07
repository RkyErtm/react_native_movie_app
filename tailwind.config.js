/** @type {import('tailwindcss').Config} */
module.exports = {
    // Bütün component ve sayfa dizinlerinizi buraya eklediğinizden emin olun
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#030014",
                secondary: "#151312",
                light: {
                    100: "#D6C7FF",
                    200: "#A8B5DB",
                    300: "#9CA4AB",
                },
                dark: {
                    100: "#221F3D",
                    200: "#0F0D23",
                },
                accent: "#AB8BFF",
            },
        },
    },
    plugins: [],
};