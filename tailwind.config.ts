import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#bae0fd",
          300: "#7cc7fb",
          400: "#36aaf5",
          500: "#0c8ee9",
          600: "#0270c7",
          700: "#0359a1",
          800: "#074c84",
          900: "#0c406e",
          950: "#08294a",
          DEFAULT: "#0f2b48",
        },
        navy: {
          50: "#f4f6f8",
          100: "#e8ecf1",
          200: "#cad5e0",
          300: "#9db3c7",
          400: "#6b8ca9",
          500: "#486d8e",
          600: "#375573",
          700: "#2d445c",
          800: "#273a4d",
          900: "#0f2336",
          950: "#091420",
        },
        teal: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
          950: "#042f2e",
        },
        surface: {
          50: "#fafbfc",
          100: "#f4f6f8",
          200: "#eef2f6",
          300: "#e2e8f0",
        }
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)",
        "card-hover": "0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)",
        dropdown: "0 10px 30px 0 rgba(15, 43, 72, 0.12)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      }
    },
  },
  plugins: [],
};

export default config;
