const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./projects/**/*.html",
    "./src/*.{js,jsx}",
    "./src/{data,lib,pages}/**/*.{js,jsx}",
    // Only the components in use. `reactbits` is an unused library folder.
    "./src/components/{Aboutme,CodeEditor,Contact,Footer,Home,Navbar,Services,Skills,Works,ui}/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans Variable", "system-ui", "sans-serif"],
        display: ["Sora Variable", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono Variable", "ui-monospace", "monospace"],
      },
      // Values live in src/index.css, once per theme.
      colors: {
        page: token("page"),
        alt: token("alt"),
        deep: token("deep"),
        surface: token("surface"),
        line: token("line"),
        field: token("field"),
        ink: token("ink"),
        muted: token("muted"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        bright: token("bright"),
        live: token("live"),
        danger: token("danger"),
        "contour-1": token("contour-1"),
        "contour-2": token("contour-2"),
      },
      maxWidth: { page: "1240px" },
      boxShadow: {
        card: "0 1px 2px rgb(var(--shadow) / 0.06), 0 14px 34px -18px rgb(var(--shadow) / 0.28)",
        frame: "0 2px 4px rgb(0 0 0 / 0.18), 0 36px 60px -28px rgb(0 0 0 / 0.6)",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
