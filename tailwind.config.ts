import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "Times New Roman", "serif"],
        sans: ["Source Sans 3", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Heritage Modern Design System
        heritage: {
          stone: {
            DEFAULT: "hsl(var(--heritage-stone))",
            light: "hsl(var(--heritage-stone-light))",
            muted: "hsl(var(--heritage-stone-muted))",
          },
          marble: {
            DEFAULT: "hsl(var(--heritage-marble))",
            warm: "hsl(var(--heritage-marble-warm))",
            cool: "hsl(var(--heritage-marble-cool))",
          },
        gold: {
          DEFAULT: "hsl(var(--heritage-gold))",
          light: "hsl(var(--heritage-gold-light))",
          dark: "hsl(var(--heritage-gold-dark))",
        },
      },
      // Brand colors - preserved gold for secondary/decorative use
      brand: {
        DEFAULT: "hsl(var(--brand-gold))",
        light: "hsl(var(--brand-gold-light))",
        dark: "hsl(var(--brand-gold-dark))",
      },
      // Liturgical accent - dynamic based on liturgical season
      liturgical: {
        DEFAULT: "hsl(var(--liturgical-accent))",
        foreground: "hsl(var(--liturgical-accent-foreground))",
      },
      liturgy: {
        green: "hsl(var(--liturgy-green))",
        purple: "hsl(var(--liturgy-purple))",
        red: "hsl(var(--liturgy-red))",
        white: "hsl(var(--liturgy-white))",
        rose: "hsl(var(--liturgy-rose))",
        blue: "hsl(var(--liturgy-blue))",
        gold: "hsl(var(--liturgy-gold))",
      },
      header: {
        DEFAULT: "hsl(var(--header-bg))",
        border: "hsl(var(--header-border))",
      },
      footer: {
        DEFAULT: "hsl(var(--footer-bg))",
        foreground: "hsl(var(--footer-foreground))",
      },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "fade-up": "fade-up 0.6s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        shimmer: "shimmer 2s infinite",
      },
      backgroundImage: {
        "heritage-gradient":
          "linear-gradient(135deg, hsl(var(--heritage-marble)) 0%, hsl(var(--heritage-marble-warm)) 100%)",
        "gold-gradient":
          "linear-gradient(135deg, hsl(var(--heritage-gold-dark)) 0%, hsl(var(--heritage-gold)) 50%, hsl(var(--heritage-gold-light)) 100%)",
        "stone-gradient":
          "linear-gradient(180deg, hsl(var(--heritage-stone)) 0%, hsl(var(--heritage-stone-light)) 100%)",
      },
      boxShadow: {
        heritage: "0 4px 20px -4px hsl(var(--heritage-stone) / 0.1)",
        "heritage-lg": "0 8px 30px -8px hsl(var(--heritage-stone) / 0.15)",
        gold: "0 4px 20px -4px hsl(var(--heritage-gold) / 0.3)",
        brand: "0 4px 20px -4px hsl(var(--brand-gold) / 0.3)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
