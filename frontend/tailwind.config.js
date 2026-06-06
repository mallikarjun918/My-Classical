/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563EB', // Modern Blue
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        accent: {
          500: '#F97316', // Orange
          600: '#ea580c',
        },
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: {
          main: '#0F172A',
          muted: '#64748b'
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 15px rgba(37, 99, 235, 0.5)',
      }
    },
  },
  plugins: [],
}
