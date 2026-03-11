// src/config/brezzo/mb-landing-001.ts

import type { LandingConfig } from "../types.ts";

// Colores extraídos del branding
const COLORS = {
  darkGreen: "#0a2e2b",
  gold: "#bca658",
  offWhite: "#f3f4f6",
};

export const config: LandingConfig = {
  seo: {
    title: "Casino de Confianza",
    description:
      "Retiros ilimitados y bonos exclusivos. ¡Regístrate ahora y gana!",
  },

  tracking: {
    facebookPixelId: "4220669401581264",
  },

  logo: {
    src: "",
    alt: "MB Landing 001 Logo",
  },

  sections: [
    {
      type: "hero",
      data: {
        title: "SOMOS PROVEEDORES DE FICHAS",
        subtitle: "VENTAS DE FICHAS AL POR MAYOR",
        buttonText: "¡ENVIAR MENSAJE!",
        buttonEffect: "pulse",
        trustPilotInfo: true,
        verifiedPlatformText: true,
        whatsappNumber: ["5493424084628"],
        whatsappMessage: "Hola! Quiero mas informacíon",
      },
    },
    {
      type: "winnerToast",
      data: {
        color: "gray-700",
        enabled: true,
        winners: [
          {
            nombre: "Lucía F.",
            premio: "$280.000",
            tiempo: "hace 23 min",
            ubicacion: "Córdoba",
          },
          {
            nombre: "Carlos R.",
            premio: "$50.000",
            tiempo: "hace 15 min",
            ubicacion: "Buenos Aires",
          },
          {
            nombre: "María G.",
            premio: "$42.000",
            tiempo: "hace 8 min",
            ubicacion: "Rosario",
          },
          {
            nombre: "Juan P.",
            premio: "$150.000",
            tiempo: "hace 5 min",
            ubicacion: "Mendoza",
          },
        ],
      },
    },
    {
      type: "gameCarousel",
      data: {
        games: [
          { src: "/games/olympus.webp", alt: "Gates of Olympus" },
          { src: "/games/gold-party.webp", alt: "Gold Party" },
          { src: "/games/Joker-jewels.webp", alt: "Joker Jewels" },
          { src: "/games/sweet-bonanza.webp", alt: "Sweet Bonanza" },
          { src: "/games/congo-clash.webp", alt: "Congo Clash" },
          { src: "/games/masks-of-fire.webp", alt: "Masks of Fire" },
        ],
      },
    },
    {
      type: "stickyBanner",
      data: {
        enabled: true,
        text: "🔥 SOMOS PROVEEDORES DE FICHAS - ¡Comunicate y unete a nuestra red!  Aceptamos todos los medios de pago Mercado Pago Ualá Transferencia Bancaria",
      },
    },
    {
      type: "background",
      data: {
        starCount: 150,
      },
    },
    {
      type: "paymentMethods",
      data: {
        methods: [
          { src: "/payment/mercado-pago.webp", alt: "Mercado Pago" },
          { src: "/payment/uala-seeklogo.webp", alt: "Ualá" },
          { src: "/payment/bank-method.webp", alt: "Transferencia Bancaria" },
        ],
      },
    },
  ],

  theme: {
    background: {
      type: "color",
      value: "#51158C ",
    },
    heroContainer: {
      style: "blurred-box",
    },
    palette: {
      primary: COLORS.gold,
      secondary: COLORS.darkGreen,
      textOnDark: COLORS.offWhite,
      textOnLight: COLORS.darkGreen,
    },
    fonts: {
      body: "Montserrat",
      headings: "Playfair Display",
    },
  },
};
