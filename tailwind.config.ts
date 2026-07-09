import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed": "#271900",
        "surface-dim": "#111316",
        "surface-container-highest": "#333538",
        "surface-container-lowest": "#0c0e11",
        "on-primary-fixed-variant": "#92001c",
        "error-container": "#93000a",
        tertiary: "#ffb781",
        "on-primary": "#680011",
        "primary-fixed-dim": "#ffb3b1",
        "surface-container": "#1e2023",
        "surface-container-low": "#1a1c1f",
        "on-surface-variant": "#e4bebc",
        surface: "#111316",
        "secondary-fixed": "#ffdea9",
        secondary: "#ffd795",
        "outline-variant": "#5b403f",
        "surface-bright": "#37393d",
        background: "#111316",
        "on-tertiary-container": "#452000",
        outline: "#ab8987",
        "surface-container-high": "#282a2d",
        "on-tertiary-fixed": "#301400",
        "tertiary-container": "#de7500",
        "inverse-on-surface": "#2f3034",
        "on-surface": "#e2e2e6",
        "inverse-primary": "#bb152c",
        "on-error": "#690005",
        "surface-variant": "#333538",
        "on-secondary-container": "#694900",
        "tertiary-fixed": "#ffdcc4",
        primary: "#ffb3b1",
        "on-tertiary-fixed-variant": "#703800",
        "secondary-container": "#fbb400",
        "primary-container": "#ff535b",
        "on-background": "#e2e2e6",
        "inverse-surface": "#e2e2e6",
        "on-tertiary": "#4e2500",
        "primary-fixed": "#ffdad8",
        "on-primary-container": "#5b000e",
        "surface-tint": "#ffb3b1",
        "on-error-container": "#ffdad6",
        "on-primary-fixed": "#410007",
        error: "#ffb4ab",
        "on-secondary": "#422c00",
        "secondary-fixed-dim": "#ffba27",
        "on-secondary-fixed-variant": "#5e4100",
        "tertiary-fixed-dim": "#ffb781"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-desktop": "80px",
        "gutter-mobile": "16px",
        "margin-mobile": "20px",
        "gutter-desktop": "24px",
        base: "8px",
        "container-max": "1280px"
      },
      fontFamily: {
        "display-lg": ["Plus Jakarta Sans"],
        "body-md": ["Work Sans"],
        "body-lg": ["Work Sans"],
        "headline-md": ["Plus Jakarta Sans"],
        "headline-lg-mobile": ["Plus Jakarta Sans"],
        "headline-lg": ["Plus Jakarta Sans"],
        "label-sm": ["JetBrains Mono"]
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "800" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "700" }],
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "700" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }]
      }
    }
  },
  plugins: [],
};
export default config;
