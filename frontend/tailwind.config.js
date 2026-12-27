/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#3D405B",
        cream: "#F4F1DE",
        coral: "#C46A64",
        sage: "#81B29A",
        surface: "#474973",
        chip: "#777ab6",
        peach: "#EAB69F",
        gold: "#F2CC8F",
      },
      fontFamily: {
        bold: ["main-bold", "sans-serif"],
        regular: ["main-regular", "sans-serif"],
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
