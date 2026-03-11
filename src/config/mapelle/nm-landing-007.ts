

// src/config/brezzo/mb-landing-001.ts

import type { LandingConfig } from '../types.ts';



export const config: LandingConfig = {
  seo: {
    title: "Casino de Confianza",
    description: "Retiros ilimitados y bonos exclusivos. ¡Regístrate ahora y gana!",
  },
  tracking: {
    facebookPixelId: "2155335984957385",
  },
   logo: {
    src: "/logos/logo-bet-new.webp", // Reemplazar con el logo del cliente (Ganamos.net o Argenbet.net)
    alt: "Logo de la Marca",
  },
  sections: [
     {
      type: 'hero',
      data: {
        variant: 'character_vip',
        title: "Bono de Bienvenida del 100% + 100 Giros Gratis",
        mainOfferTitleBorder: "[text-shadow:0_0_15px_#a21caf]",
        subtitle: "Escribinos apretando el botón de abajo",
        buttonText: "Jugá Ahora",
        whatsappNumber: ["5491168906295", "5491168915084"],
        whatsappMessage: "Hola! Quiero mi bono del 100% + 100 Giros Gratis!",
        bottomBanner: {
          text: "ATENCIÓN Y RETIROS LAS 24 HS",
          style: "info"
        },
        characterImage: { src: "/logos/modalMaskot.webp", alt: "VIP Character" }, // Asumiendo una imagen de personaje VIP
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
      background: { type: 'color', value: '#1a0033' }, // Fondo morado oscuro
    heroContainer: { style: 'transparent', backgroundColor: '#2a005a', borderColor: '#4B0082' }, // Contenedor morado oscuro
    palette: {
      primary: '#9370DB', // Morado claro
      secondary: '#4B0082', // Morado oscuro
      textOnDark: '#FFFFFF',
      textOnLight: '#000000',
    },
    fonts: {
      headings: 'Playfair Display',
      body: 'Montserrat',
    }
  },
};