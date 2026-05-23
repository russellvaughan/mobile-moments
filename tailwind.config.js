/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 18px 44px rgba(68, 64, 60, 0.07)",
        lift: "0 22px 54px rgba(68, 64, 60, 0.11)",
      },
      colors: {
        brand: {
          50: "#f3f6ef",
          100: "#e5ecde",
          700: "#667a58",
          800: "#526548",
          900: "#3f5038",
        },
        taupe: {
          50: "#f7f2ea",
          100: "#eee4d6",
          700: "#8a7358",
        },
        meadow: {
          50: "#f4f8f0",
          100: "#e3edd9",
          600: "#5f7f49",
        },
      },
    },
  },
  plugins: [],
};
