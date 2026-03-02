/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./public/**/*.{html,js}"],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#06b6d4', // Cyan for ION branding
                secondary: '#0891b2', // Darker cyan
                accent: '#22d3ee', // Light cyan accent
                dark: {
                    primary: '#22d3ee', // Bright cyan for dark mode
                    secondary: '#0891b2',
                    accent: '#67e8f9',
                    text: '#ffffff', // Pure white for maximum contrast
                    'text-secondary': '#a0a0a0', // Light gray for secondary text
                    background: '#000000', // Pure black background
                    'background-secondary': '#0a0a0a', // Almost black with subtle lift
                    'background-tertiary': '#111111', // Dark gray for cards/elevated elements
                    border: '#1a1a1a', // Very subtle border
                    'border-light': '#222222', // Slightly lighter border for hover states
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'custom': '0 4px 14px rgba(0, 0, 0, 0.1)',
                'dark': '0 4px 14px rgba(0, 0, 0, 0.25)',
            },
            animation: {
                'morph': 'morph 8s ease-in-out infinite',
                'pulse-slow': 'pulse 10s infinite',
            },
            keyframes: {
                morph: {
                    '0%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
                    '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
                    '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
                },
                pulse: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                }
            }
        },
    },
    plugins: [],
}