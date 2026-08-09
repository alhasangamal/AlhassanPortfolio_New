
/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#6366F1', // Indigo Accent
                    50: '#F5F3FF',
                    100: '#EDE9FE',
                    200: '#DDD6FE',
                    300: '#C4B5FD',
                    400: '#A78BFA',
                    500: '#8B5CF6',
                    600: '#7C3AED',
                    700: '#6D28D9',
                    800: '#5B21B6',
                    900: '#4C1D95',
                },
                secondary: {
                    DEFAULT: '#111827', // Slate/Dark Gray
                    50: '#F9FAFB',
                    100: '#F3F4F6',
                    200: '#E5E7EB',
                    300: '#D1D5DB',
                    400: '#9CA3AF',
                    500: '#6B7280',
                    600: '#4B5563',
                    700: '#374151',
                    800: '#1F2937',
                    900: '#111827',
                },
                accent: {
                    cyan: '#06b6d4',
                    blue: '#3b82f6',
                    indigo: '#6366f1',
                    violet: '#8b5cf6',
                    glow: '#a5b4fc',
                },
                dark: {
                    bg: '#030712', // Premium Deep Slate (Sky at night)
                    card: '#0B1120', // Deep Indigo Slate
                    border: '#1F2937',
                    surface: '#111827',
                    muted: '#94A3B8'
                }
            },
            fontFamily: {
                sans: ['Inter', 'Vazirmatn', 'system-ui', 'sans-serif'],
                heading: ['"Plus Jakarta Sans"', '"Readex Pro"', 'sans-serif'],
                body: ['Inter', 'Vazirmatn', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'float-slow': 'float 8s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
                'grid-fade': 'grid-fade 10s ease-in-out infinite',
                'morph': 'morph 8s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%': { opacity: '0.7', transform: 'scale(1.05)' },
                },
                'grid-fade': {
                    '0%, 100%': { opacity: '0.2' },
                    '50%': { opacity: '0.5' },
                },
                morph: {
                    '0%, 100%': { 'border-radius': '60% 40% 30% 70% / 60% 30% 70% 40%' },
                    '50%': { 'border-radius': '30% 60% 70% 40% / 50% 60% 30% 60%' },
                }
            }
        },
    },
    plugins: [],
};
