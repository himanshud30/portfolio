/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // The document side (planning)
        paper: "#ffffff",
        wash: "#f6f7f8",
        rule: "#e3e5e8",
        ink: "#23262b",
        soft: "#5f656e",
        // The edit side (finishing)
        desk: "#17181b",
        panel: "#212327",
        groove: "#34373d",
        chalk: "#eceef1",
        dim: "#a2a8b2",
        stage: "#a9c2fa",
        // The playhead
        play: "#1a66d9",
        playlit: "#4c9bff",
        // Clip labels
        blue: "#3f6fd8",
        mango: "#e9a23b",
        teal: "#2f9e8f",
        violet: "#7a62cf",
        rose: "#d5607f",
        saffron: "#dc6b2f",
      },
      fontSize: {
        "2xl": ["1.5rem", "1.22"],
        "3xl": ["1.875rem", "1.16"],
        "4xl": ["2.35rem", "1.1"],
        "5xl": ["3.1rem", "1.06"],
        "6xl": ["3.9rem", "1.02"],
        "7xl": ["4.9rem", "1"],
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', '"Tiro Devanagari Hindi"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
