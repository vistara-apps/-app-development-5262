/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 10%, 98%)',
        accent: 'hsl(150, 70%, 50%)',
        primary: 'hsl(210, 89%, 40%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(220, 10%, 10%)',
        'text-secondary': 'hsl(220, 10%, 40%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 16px 32px hsla(0, 0%, 0%, 0.16)',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
    },
  },
  plugins: [],
}