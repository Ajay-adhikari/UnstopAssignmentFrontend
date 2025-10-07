/** @type {import('tailwindcss').Config} */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f4f4f4', // custom blue
        secondary:'#FFFFFF',
        // imageCard:[ rgba(226, 226, 226, 1)]
      },
    },
  },
    plugins: [],
}

