/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7C5CFC',
          light: '#EDE9FE',
          dark: '#5B3FD4',
        },
        accent: '#F59E0B',
        danger: '#EF4444',
        success: '#10B981',
        bg: '#F8F7FC',
        card: '#FFFFFF',
        text: {
          DEFAULT: '#1E1B3A',
          light: '#6B7280',
        },
        border: '#E5E7EB',
      },
      boxShadow: {
        'custom': '0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.06)',
        'custom-lg': '0 10px 25px rgba(124,92,252,.12)',
      },
      borderRadius: {
        'custom': '12px',
        'custom-sm': '8px',
      }
    },
  },
  plugins: [],
}
