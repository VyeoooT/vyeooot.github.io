/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./showcase/index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Be Vietnam Pro"',
          "system-ui",
          "sans-serif",
        ],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "#F5F5F7",
        surface: "#FFFFFF",
        ink: "#1D1D1F",
        muted: "#6E6E73",
        accent: "#0071E3",
        "accent-hover": "#0077ED",
        hairline: "rgba(0, 0, 0, 0.08)",
      },
      boxShadow: {
        tile: "0 2px 12px rgba(0, 0, 0, 0.04)",
        "tile-hover": "0 12px 32px rgba(0, 0, 0, 0.08)",
        stage: "0 24px 64px rgba(0, 0, 0, 0.14), 0 4px 16px rgba(0, 0, 0, 0.06)",
        sheet: "0 32px 80px rgba(0, 0, 0, 0.22)",
      },
    },
  },
  plugins: [],
}
