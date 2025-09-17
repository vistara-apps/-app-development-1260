/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 90%, 50%)',
        accent: 'hsl(140, 70%, 60%)',
        danger: 'hsl(9, 80%, 60%)',
        warning: 'hsl(35, 90%, 60%)',
        surface: 'hsl(0, 0%, 100%)',
        bg: 'hsl(210, 30%, 98%)',
        'text-primary': 'hsl(210, 20%, 15%)',
        'text-secondary': 'hsl(210, 15%, 45%)',
        'dark-bg': 'hsl(210, 20%, 8%)',
        'dark-surface': 'hsl(210, 15%, 12%)',
        'dark-border': 'hsl(210, 15%, 18%)',
        'dark-text-primary': 'hsl(0, 0%, 95%)',
        'dark-text-secondary': 'hsl(210, 15%, 65%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 30%, 10%, 0.08)',
        'card-dark': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}