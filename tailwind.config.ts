import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem",
        lg: "2.5rem",
      },
      screens: {
        "2xl": "1100px",
      },
    },
    extend: {
      colors: {
        // shadcn-style tokens (HSL CSS vars) — adicionados sem sobrescrever defaults
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        sidebar: {
          DEFAULT: "hsl(var(--sidebar))",
          foreground: "hsl(var(--sidebar-foreground))",
          accent: "hsl(var(--sidebar-accent))",
        },

        // Legacy tokens — remapeados para os HEX do DS
        brand: {
          primary: "#2563EB",
          strong: "#1D4ED8",
          accent: "#2563EB",
          tint: "#DBE7FE",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F8FAFC",
          dark: "#0F1729",
          "dark-elev": "#1E293B",
          "dark-hover": "#1E293B",
          "dark-chip": "#1E293B",
        },
        ink: {
          DEFAULT: "#1E293B",
          muted: "#475569",
          subtle: "#64748B",
          placeholder: "#94A3B8",
        },
        line: "#E2E8F0",
        danger: "#EF4444",
        success: "#10B981",
        warning: "#F97316",
      },
      borderColor: {
        DEFAULT: "hsl(var(--border))",
      },
      fontFamily: {
        // Usar string-única sem aspas escapadas — Tailwind compila como CSS literal
        display: 'var(--font-display, "Outfit"), "Outfit", Inter, ui-sans-serif, system-ui, sans-serif',
        sans: 'var(--font-inter, "Inter"), Inter, ui-sans-serif, system-ui, sans-serif',
      },
      borderRadius: {
        // Adicionar tokens novos SEM sobrescrever defaults do Tailwind
        pill: "999px",
      },
      boxShadow: {
        // Aliases legados; defaults sm/md/lg do Tailwind ficam intactos
        soft: "0 1px 2px 0 rgba(0,0,0,0.05)",
        card: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)",
        hero: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
        focus: "0 0 0 3px rgba(37,99,235,0.18)",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.25s cubic-bezier(0.4, 0, 0.2, 1) both",
        "fade-in": "fade-in 0.18s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
