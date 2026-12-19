const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Todos los colores salen de variables CSS (src/index.css),
        // así el modo claro/oscuro cambia sin tocar los componentes.
        ink: {
          950: v("--ink-950"),
          900: v("--ink-900"),
          850: v("--ink-850"),
          800: v("--ink-800"),
          700: v("--ink-700"),
        },
        zinc: {
          50: v("--zinc-50"),
          100: v("--zinc-100"),
          300: v("--zinc-300"),
          400: v("--zinc-400"),
          500: v("--zinc-500"),
          600: v("--zinc-600"),
        },
        // "white" se usa solo como tinte de bordes y fondos sutiles:
        // en modo claro pasa a ser negro.
        white: v("--tint"),
        accent: {
          DEFAULT: v("--accent"),
          soft: v("--accent-soft"),
          dim: v("--accent-dim"),
        },
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};
