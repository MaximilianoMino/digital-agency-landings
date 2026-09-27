import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "GANAMOS - Creá tu usuario",
    description: "Acceso simple y directo. Te derivamos por WhatsApp con una persona disponible.",
  },
  tracking: { facebookPixelId: "YOUR_FACEBOOK_PIXEL_ID" },
  logo: { src: "/logos/ganamos.webp", alt: "GANAMOS" },
  sections: [
    {
      type: 'hero',
      data: {
        variant: 'casino_neon',
        casinoNeon: {
          logo: { src: "/logos/ganamos.webp", alt: "GANAMOS" },
          statusBadge: { text: "Atención disponible", dotColor: "green" },
          titleLines: ["CREÁ TU", "USUARIO"],
          card: {
            instructionTitle: "ACCESO SIMPLE Y DIRECTO",
            instructionSubtitle: "Te derivamos por WhatsApp con una persona disponible para ayudarte.",
            steps: [
              { number: 1, title: "Tocá el botón", subtitle: "Se abre WhatsApp automáticamente." },
              { number: 2, title: "Recibí atención personalizada", subtitle: "Un asesor disponible continúa el proceso." },
              { number: 3, title: "Activá tu usuario", subtitle: "Proceso rápido desde el celular." },
            ],
            ctaText: "🚀 CREAR MI USUARIO",
          },
          footer: {
            legalText: "Servicio exclusivo para mayores de 18 años.",
            badges: ["+18", "WhatsApp", "Atención rápida"],
            finalText: "Usá la plataforma de manera responsable.",
          },
        },
      },
    },
  ],
  theme: {
    background: { type: 'color', value: '#09090b' },
    heroContainer: { style: 'transparent' },
    palette: {
      primary: '#d946ef',
      secondary: '#a855f7',
      textOnDark: '#ffffff',
      textOnLight: '#09090b',
    },
    fonts: {
      headings: 'Poppins',
      body: 'Poppins',
    },
  },
};