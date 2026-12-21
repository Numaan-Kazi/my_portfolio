const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: color("bg"),
        surface: color("surface"),
        subtle: color("subtle"),
        line: color("line"),
        fg: color("fg"),
        muted: color("muted"),
        accent: color("accent"),
        accent2: color("accent2"),
        "accent-fg": color("accent-fg"),
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgb(var(--accent) / 0.45)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        gradient: { to: { backgroundPosition: "200% center" } },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        blink: { "50%": { opacity: "0" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        gradient: "gradient 6s linear infinite",
        float: "float 8s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
