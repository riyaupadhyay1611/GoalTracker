/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', "monospace"],
      },
      colors: {
        pact: {
          pink: "#f5b6c9",
          pinkDark: "#e893ad",
          purple: "#7b6fd6",
          purpleDark: "#574b9e",
          night: "#2b2147",
          nightLight: "#3d3166",
          blue: "#9ad0ec",
          blueDark: "#6fb3d9",
          cream: "#fdf3f7",
          gold: "#f6c453",
        },
      },
      boxShadow: {
        pixel: "4px 4px 0px 0px rgba(43, 33, 71, 0.9)",
        "pixel-sm": "2px 2px 0px 0px rgba(43, 33, 71, 0.9)",
      },
      borderRadius: {
        pixel: "8px",
      },
    },
  },
  plugins: [],
};
