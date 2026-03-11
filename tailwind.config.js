// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    "./public/**/*.html"
  ],
  theme: {
    extend: {
      // Porqué: Centralizamos los tokens del diseño para consistencia.
      colors: {
        'surface-card': '#1F2937', // Un gris oscuro para las tarjetas (gray-800)
        'surface-bg': '#111827',   // El fondo principal (gray-900)
        'primary-cta': '#FBBF24',   // Amarillo/oro para botones principales (amber-400)
        'primary-cta-hover': '#F59E0B', // Un tono más oscuro para el hover (amber-500)
        'secondary-cta': '#374151', // Gris para botones secundarios (gray-700)
        'secondary-cta-hover': '#4B5563', // Hover para secundarios (gray-600)
      },
      fontFamily: {
        // Porqué: Aseguramos que toda la app use la tipografía del diseño.
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
        require('@tailwindcss/forms'),

  ],
}