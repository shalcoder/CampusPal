/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // AMD Aesthetic Palette
                'amd-red': '#ED1C24',
                'amd-orange': '#F7931E',
                'epyc-blue': '#0071C5',
                'cyber-dark': '#0a0a0a',
                'cyber-gray': '#121212',
                
                // Keep keeping legacy colors alive to prevent crashes in old components before we refactor them
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                },
                dark: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    900: '#0f172a',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
                display: ['Orbitron', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
                'soft-lg': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
                // Cyberpunk Glow Effects
                'neon-red': '0 0 10px rgba(237, 28, 36, 0.4), 0 0 20px rgba(237, 28, 36, 0.2)',
                'neon-orange': '0 0 10px rgba(247, 147, 30, 0.4), 0 0 20px rgba(247, 147, 30, 0.2)',
                'neon-blue': '0 0 10px rgba(0, 113, 197, 0.4), 0 0 20px rgba(0, 113, 197, 0.2)',
            },
        },
    },
    plugins: [],
}
