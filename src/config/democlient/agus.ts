// src/config/brezzo/mb-landing-001.ts

import type { LandingConfig } from "../types.ts";

export const config: LandingConfig = {
  seo: {
    title: "Landing dany",
    description:
      "Retiros ilimitados y bonos exclusivos. ¡Regístrate ahora y gana!",
  },
  logo: {
    alt: "MB Landing 001 Logo",
    src: "/characters/promotions-dog.webp",
  },
  theme: {
    fonts: {
      body: "Montserrat",
      headings: "Playfair Display",
    },
    palette: {
      primary: "#bca658",
      secondary: "#0a2e2b",
      textOnDark: "#f3f4f6",
      textOnLight: "#0a2e2b",
    },
    background: {
      type: "color",
      value: "#1a0b2e",
    },
    heroContainer: {
      style: "blurred-box",
    },
  },
  sections: [
    {
      data: {
        title: "SHELBY\nCARGAS ONLINE",
        titleClassName:
          "text-[#f8d34f] [text-shadow:0_2px_0_#7a4f00,0_4px_0_#5a3d00,0_10px_18px_rgba(0,0,0,0.45)]",
        subtitle: "Retiros de hasta $1.000.000 en el acto ✅",
        buttonText: "¡CREA TU USUARIO!",
        buttonEffect: "pulse_shine",
        variant: "character_vip",
        characterImage: {
          alt: "Shelby Cargas Online",
          src: "/games/games-logos.webp",
        },
        trustPilotInfo: true,
        whatsappNumber: [
          "5491133400334",
          "5491171029741",
          "5493541331674",
          "5491161206276",
          "5491171025098",
        ],
        whatsappMessage:
          "Hola! QUIERO CREAR UN USUARIO CON EL BONO DEL 35%, MI NOMBRE ES:",
        verifiedPlatformText: true,
      },
      type: "hero",
    },
    {
      data: {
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
      type: "winnerToast",
    },
    {
      data: {
        games: [
          {
            alt: "Gates of Olympus",
            src: "/games/olympus.webp",
          },
          {
            alt: "Gold Party",
            src: "/games/gold-party.webp",
          },
          {
            alt: "Joker Jewels",
            src: "/games/Joker-jewels.webp",
          },
          {
            alt: "Sweet Bonanza",
            src: "/games/sweet-bonanza.webp",
          },
          {
            alt: "Congo Clash",
            src: "/games/congo-clash.webp",
          },
          {
            alt: "Masks of Fire",
            src: "/games/masks-of-fire.webp",
          },
        ],
      },
      type: "gameCarousel",
    },
    {
      data: {
        text: "🔥 BONO ACTIVO - ¡Solicítalo ahora por WhatsApp después de registrarte!",
        enabled: true,
      },
      type: "stickyBanner",
    },
    {
      data: {
        starCount: 150,
      },
      type: "background",
    },
    {
      data: {
        methods: [
          {
            alt: "Mercado Pago",
            src: "/payment/mercado-pago.webp",
          },
          {
            alt: "Ualá",
            src: "/payment/uala-seeklogo.webp",
          },
          {
            alt: "Transferencia Bancaria",
            src: "/payment/bank-method.webp",
          },
        ],
      },
      type: "paymentMethods",
    },
  ],
  tracking: {
    facebookPixelId: "1484017249599660",
  },
};
