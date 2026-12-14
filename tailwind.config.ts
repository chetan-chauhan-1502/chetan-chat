import type { Config } from "tailwindcss"
const v = (n: string) => `hsl(var(--${n}))`
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      border: v("border"), input: v("input"), ring: v("ring"), background: v("background"), foreground: v("foreground"),
      primary: { DEFAULT: v("primary"), foreground: v("primary-foreground") },
      secondary: { DEFAULT: v("secondary"), foreground: v("foreground") },
      muted: { DEFAULT: v("muted"), foreground: v("muted-foreground") },
      accent: { DEFAULT: v("accent"), foreground: v("foreground") },
      card: { DEFAULT: v("card"), foreground: v("foreground") },
      popover: { DEFAULT: v("card"), foreground: v("foreground") },
      ink: "#080D19", ink2: "#111827", brand: "#2563EB", sky: "#60A5FA", ok: "#22C55E",
    },
    borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
    fontFamily: { sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"] },
  } },
  plugins: [require("tailwindcss-animate")],
}
export default config
