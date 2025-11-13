/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],

}
module.exports = {
    theme: {
        extend: {
            colors: {
                brown: {
                    700: '#8B4513',
                    800: '#5C3317'
                },
                red: {
                    700: '#B22222'
                }
            },
            fontFamily: {
                serif: ['"Old Standard TT"', 'serif'],
            }
        }
    }
}
