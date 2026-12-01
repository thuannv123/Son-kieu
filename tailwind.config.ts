import type { Config } from "tailwindcss";

/*
 * Sơn Kiều design tokens — "Rừng · Đá vôi · Suối ngọc · Nắng"
 *  ink   — deep jungle canopy (dark surfaces, headings)
 *  jade  — cave-lake water (primary brand)
 *  sand  — limestone / warm paper (light surfaces)
 *  sun   — late-afternoon sun (CTA, highlights)
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        cursive: ["var(--font-display)", "Georgia", "serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#0F241D",
          900:     "#0F241D",
          800:     "#173A2E",
          700:     "#21493A",
          600:     "#2E5B4A",
        },
        jade: {
          DEFAULT: "#1F6B57",
          50:      "#EEF6F2",
          100:     "#D7EBE2",
          200:     "#AED6C5",
          300:     "#7FBBA3",
          400:     "#4E9C81",
          500:     "#2F8068",
          600:     "#1F6B57",
          700:     "#185645",
          800:     "#134536",
          900:     "#0F3529",
        },
        sand: {
          DEFAULT: "#F6F1E8",
          50:      "#FCFAF6",
          100:     "#F6F1E8",
          200:     "#ECE3D3",
          300:     "#DDCFB6",
        },
        sun: {
          DEFAULT: "#E07A35",
          50:      "#FDF3EB",
          100:     "#FBE3D0",
          400:     "#EA9356",
          500:     "#E07A35",
          600:     "#C9642A",
          700:     "#A44F22",
        },
        brand: {
          bg:      "#ffffff",
          soft:    "#FCFAF6",
          paper:   "#F6F1E8",
          ink:     "#0F241D",
          mid:     "#3B4A44",
          muted:   "#6B7671",
          primary: "#1F6B57",
          forest:  "#185645",
          deep:    "#0F3529",
          border:  "#E7E1D6",
        },
        canopy: {
          DEFAULT: "#0F241D",
          mid:     "#173A2E",
          light:   "#21493A",
          text:    "rgba(255,255,255,0.82)",
        },
        /* Remap emerald → jade so legacy pages harmonise with the new palette */
        emerald: {
          50:  "#EEF6F2",
          100: "#D7EBE2",
          200: "#AED6C5",
          300: "#7FBBA3",
          400: "#4E9C81",
          500: "#2F8068",
          600: "#1F6B57",
          700: "#185645",
          800: "#134536",
          900: "#0F3529",
          950: "#0F241D",
        },
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft:  "0 1px 2px rgba(15,36,29,0.04), 0 8px 24px -8px rgba(15,36,29,0.10)",
        lift:  "0 2px 4px rgba(15,36,29,0.04), 0 24px 48px -16px rgba(15,36,29,0.22)",
        float: "0 30px 80px -20px rgba(15,36,29,0.35)",
      },
      backgroundImage: {
        "canopy-gradient": "linear-gradient(180deg, #0F241D 0%, #173A2E 100%)",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)"    },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)"    },
          "50%":      { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0"  },
        },
        kenburns: {
          "0%":   { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)"    },
        },
      },
      animation: {
        "fade-up":  "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in":  "fadeIn 0.5s ease-out both",
        float:      "float 5s ease-in-out infinite",
        shimmer:    "shimmer 2.5s linear infinite",
        kenburns:   "kenburns 14s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
