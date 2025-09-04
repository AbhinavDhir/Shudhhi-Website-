module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFFDEB",
        bluish: "rgba(194, 200, 247, 0.6)",
        shBlue: "#1A4D8F",
      },
      fontFamily: {
        poppins: ["Poppins", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
