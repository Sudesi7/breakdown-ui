module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6fbff",
          100: "#eaf6ff",
          300: "#7cc7ff",
          500: "#3398ff",
          700: "#0b6adf"
        },
        accent: {
          50: "#fff7f0",
          100: "#ffe9d6",
          500: "#ff8c42"
        }
      },
      borderRadius: { xl: "1.25rem" }
    }
  },
  plugins: []
};
