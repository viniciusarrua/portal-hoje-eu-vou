/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FAF9F5',
          50: '#FDFCF9',
          100: '#FAF9F5',
          200: '#F4F1EA',
          300: '#EAE6DC',
        },
        ink: {
          DEFAULT: '#0F172A',
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
          200: '#E2E8F0',
          100: '#F1F5F9',
        },
        tunel: {
          DEFAULT: '#0D6838',
          light: '#E8F5EE',
          dark: '#074825',
          hover: '#0B5930',
        },
        beer: {
          DEFAULT: '#D97706',
          light: '#FEF3C7',
          dark: '#92400E',
          hover: '#B45309',
        },
        coral: {
          DEFAULT: '#E24A2A',
          light: '#FDEAE6',
          dark: '#B93217',
          hover: '#CD3E20',
        },
        cobalt: {
          DEFAULT: '#1D4ED8',
          light: '#EFF6FF',
          dark: '#1E40AF',
        },
        flame: {
          DEFAULT: '#FF5500',
          50: '#FFF4ED',
          100: '#FFE6D5',
          500: '#FF5500',
          600: '#E64A00',
          700: '#CC3D00',
        },
        forest: {
          DEFAULT: '#082F24',
          light: '#E6F7F0',
          deep: '#041F17',
          mint: '#00E599',
        },
        bavaria: {
          DEFAULT: '#D97706',
          gold: '#F59E0B',
          dark: '#78350F',
          malt: '#B45309',
        },
        midnight: {
          DEFAULT: '#080C14',
          card: '#0F1626',
          surface: '#162035',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          card: '#FFFFFF',
          border: '#E8E3DA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(15, 23, 42, 0.04)',
        'card': '0 8px 24px -4px rgba(15, 23, 42, 0.06), 0 2px 6px -2px rgba(15, 23, 42, 0.02)',
        'card-hover': '0 20px 35px -8px rgba(15, 23, 42, 0.12), 0 6px 12px -4px rgba(15, 23, 42, 0.04)',
        'pill': '0 4px 14px rgba(15, 23, 42, 0.08)',
        'dropdown': '0 12px 32px rgba(15, 23, 42, 0.12)',
      }
    },
  },
  plugins: [],
};
