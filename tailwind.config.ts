import type { Config } from "tailwindcss";

// Tailwind v4 is configured CSS-first: the design tokens and the
// `bg-card` / `text-muted-foreground` / … color utilities are defined in
// `app/globals.css` (`@theme inline`), and content sources are auto-detected.
// This file is kept only for tooling that still expects it.
export default {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
} satisfies Config;
