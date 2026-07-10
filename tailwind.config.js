// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
    theme: {
     extend: {
      /* Custom Colors */
      colors: {
        primary: "#c91b68",      // Neon Red - Main accent
        secondary: "#c91b68",    // Neon Red - Secondary
        accent: "#a01554",       // Deep Red - Pressed state
        hover: "#809fff",        // Pastel Blue - Hover
        warm: "#F5A623",         // Amber - Rare accents
        black: "#0d0f12",
      backgroundImage: {
        'accent-gradient': "linear-gradient(135deg, #c91b68 0%, #809fff 100%)",
      },
        // Semantic colors
        success: "#c91b68",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#3B82F6",
      },
      


      /* Custom Fonts */
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },

      /* Font Sizes (Optional - for consistency) */
      fontSize: {
        'xs': ['12px', { lineHeight: '16px' }],
        'sm': ['14px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '28px' }],
        'xl': ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
        '4xl': ['36px', { lineHeight: '40px' }],
        '5xl': ['48px', { lineHeight: '52px' }],
        '6xl': ['60px', { lineHeight: '66px' }],
      },

      /* Spacing (Optional - for consistency) */
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px',
      },

      /* Border Radius */
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'full': '9999px',
      },
    },
  },
  plugins: [],
}