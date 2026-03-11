// src/config/brezzo/mb-landing-001.ts

import type { LandingConfig } from '../types.ts';

// Colores extraídos del branding
const COLORS = {
  darkGreen: '#0a2e2b',
  gold: '#bca658',
  lightGold: '#d8c378',
  offWhite: '#f3f4f6',
};

export const config: LandingConfig = {
  seo: {
    title: "Casino de Confianza",
    description: "Retiros ilimitados y bonos exclusivos. ¡Regístrate ahora y gana!",
  },
  tracking: {
    facebookPixelId: "1805352790398465",
  },
  logo: {
    src: "https://ganamos.net/img/src/features/home/desktop/HomeMainSlots/img/crash-icon.png", // Reemplazar con el logo del cliente (Ganamos.net o Argenbet.net)
    alt: "Logo de la Marca",
  },
  sections: [
    {
      type: 'hero',
      data: {
        title: "Casino de Confianza",
        subtitle: "Retiros Ilimitados",
        buttonText: "¡CREA TU USUARIO!",
        whatsappNumber: ["5492346456149"],
        whatsappMessage: "Hola! Quiero hacer una carga con el bono del 30%",
        buttonEffect: 'pulse',
        trustPilotInfo: true,
        verifiedPlatformText: true
      }
    },
    {
      type: 'winnerToast',
      data: {
        color: "gray-700",
        enabled: true,
        winners: [
          { nombre: "Lucía F.", premio: "$280.000", ubicacion: "Córdoba", tiempo: "hace 23 min" },
          { nombre: "Carlos R.", premio: "$50.000", ubicacion: "Buenos Aires", tiempo: "hace 15 min" },
          { nombre: "María G.", premio: "$42.000", ubicacion: "Rosario", tiempo: "hace 8 min" },
          { nombre: "Juan P.", premio: "$150.000", ubicacion: "Mendoza", tiempo: "hace 5 min" },
        ],
      }
    },
    {
      type: 'gameCarousel',
      data: {
        games: [
          { src: "/games/olympus.webp", alt: "Gates of Olympus" },
          { src: "/games/gold-party.webp", alt: "Gold Party" },
          { src: "/games/Joker-jewels.webp", alt: "Joker Jewels" },
          { src: "/games/sweet-bonanza.webp", alt: "Sweet Bonanza" },
          { src: "/games/congo-clash.webp", alt: "Congo Clash" },
          { src: "/games/masks-of-fire.webp", alt: "Masks of Fire" },
        ]
      }
    },
    {
      type: 'stickyBanner',
      data: {
        enabled: true,
        text: "🔥 BONO ACTIVO - ¡Solicítalo ahora por WhatsApp después de registrarte!",
      }
    },
    {
      type: 'background',
      data: {
        starCount: 150,
      }
    },
    {
      type: 'paymentMethods',
      data: {
        methods: [
          { src: '/payment/mercado-pago.webp', alt: 'Mercado Pago' },
          { src: '/payment/uala-seeklogo.webp', alt: 'Ualá' },
          { src: '/payment/bank-method.webp', alt: 'Transferencia Bancaria' }
        ]
      }
    },
  ],
  theme: {
     background: {
      type: 'color',
      value: '#51158C ',
    },
    heroContainer: {
      style: 'blurred-box',
    },
    palette: {
      primary: COLORS.gold,
      secondary: COLORS.darkGreen,
      textOnDark: COLORS.offWhite,
      textOnLight: COLORS.darkGreen,
    },
    fonts: {
      headings: 'Playfair Display',
      body: 'Montserrat',
    }
  },
};