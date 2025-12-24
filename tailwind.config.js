/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'chilis-red': '#EE2722',        // Official Chili's Primary Red
                'chilis-red-dark': '#C4162E',   // Hover/Dark Red
                'chilis-green': '#2E7D32',      // Brand Green Accent
                'chilis-black': '#1A1A1A',      // Primary Text/Dark
                'chilis-gray': '#9CA3AF',       // Disabled Text
                'chilis-gray-light': '#E5E5E5', // Disabled Background
                'chilis-white': '#FFFFFF',      // White
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
