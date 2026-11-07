/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        rojo: '#8F1721',          // Rouge profond
        amarillo: '#F4C542',      // Jaune soleil
        crema: '#F7F1E7',         // Crème (fond principal)
        charbon: '#292B2A',       // Charbon (titres & texte principal)
        terracotta: '#D97952',    // Terracotta (accents & détails)
        blanco: '#FFFFFF',        // Blanc (surfaces & cartes)
        marino: '#292B2A',        // Alias rétro-compatible charbon
        celeste: '#EBE3D5',       // Teinte chaude douce (remplace le bleu ciel)
        niebla: '#F4ECE1',        // Crème doux secondaire
        oliva: '#2A6E53',         // Vert olive pour validations
        dorado: '#DFA327',        // Or chaud pour récompenses
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Figtree', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 1px 3px rgba(41, 43, 42, 0.05), 0 8px 20px -6px rgba(41, 43, 42, 0.07)',
        editorial: '0 4px 20px -2px rgba(41, 43, 42, 0.07), 0 2px 6px -1px rgba(41, 43, 42, 0.04)',
        elevada: '0 16px 36px -8px rgba(41, 43, 42, 0.12), 0 4px 12px -2px rgba(41, 43, 42, 0.06)',
        calida: '0 10px 25px -5px rgba(143, 23, 33, 0.15)',
        dorada: '0 10px 25px -5px rgba(244, 197, 66, 0.3)',
      },
    },
  },
  plugins: [],
}
