import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: "#C1FA1A",
        white: "#FDFDFD",
        "soft-gray": "#E3E7D5",
        gray: "#BABAB9",
        dark: "#1D1F22",
        muted: "#6C6F67",
      },
      fontFamily: {
        heading: ["Space Grotesk", "General Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "Neue Montreal", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
