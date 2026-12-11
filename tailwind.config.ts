/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0f1e",
        surface: "#121a31",
        raised: "#1b2542",
        line: "#2b3760",
        ink: "#f6f1e6",
        muted: "#98a3c2",
        saffron: "var(--theme-accent, #ffb938)",
        mint: "#4fe0a4",
        rose: "#ff8fb1",
        sky: "#7ab8ff",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
