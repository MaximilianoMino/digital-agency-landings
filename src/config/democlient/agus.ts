// src/config/brezzo/mb-landing-001.ts

import type { LandingConfig } from "../types.ts";

export const config: LandingConfig = {
  seo: {
    title: "P01 - Grupo Azar",
    description:
      "Retiros ilimitados y bonos exclusivos. ¡Regístrate ahora y gana!",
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
      value: "#0e0e0e",
    },
    heroContainer: {
      style: "solid-box",
    },
  },
  logo: {
    src: "/logos/grupo-azar.png",
    alt: "Grupo Azar Logo",
  },
  sections: [
    {
      data: {
        title: "CLUB-AZARLATINO",
        titleClassName: "!text-[#ffff] !text-3xl font-bold tracking-wide",
        subtitleClassName: "!text-lg !text-[#aaa] !font-medium",
        buttonStyle: "azulatino",
        subtitle:
          "Contactá al equipo de WhatsApp con este enlace activo disponible",
        buttonText: "¡CREA TU USUARIO!",
        buttonEffect: "pulse_shine",
        whatsappNumber: ["5491133400123"],
        whatsappMessage:
          "Hola! QUIERO CREAR UN USUARIO CON EL BONO DEL 35%, MI NOMBRE ES:",
      },
      type: "hero",
    },
  ],
  tracking: {
    facebookPixelId: "1484017249599265",
  },
};
