import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "50% Extra - ¡Juega ahora!",
    description: "Recibe 100% extra en tu primer depósito para Casino hasta $100.000.",
  },
  tracking: {
    facebookPixelId: "1484017249599660",
  },
  sections: [
    {
      type: 'hero',
      data: {
        variant: 'joker_carousel',
        topBanner: { text: "24h en vivo", style: "attention" },
        title: "Bono de Bienvenida del 100%",
        subtitle: "Escribinos apretando el botón de abajo",
        mainOfferTitleBorder: "[text-shadow:0_0_10px_#9333ea]",
        buttonText: "Jugá ahora",
        characterImage: { src: "/characters/spaceman-icon.webp", alt: "Joker Character" }, // Ruta corregida
        whatsappNumber: ["5491160327171", "5491160378692", "5491126939913" ],
        whatsappMessage: "Hola! Quiero mi bono de 100%!",
        additionalBadges: [
          { text: "Pagos en el acto", icon: "heroicons:currency-dollar-solid", style: "default" },
          { text: "Plataforma Verificada", icon: "heroicons:check-circle-solid", style: "verified" }
        ],
      }
      },
    
    {
      type: 'gameCarousel',
      data: {
        title: "Descubrí nuestros juegos favoritos",
        games: [
          { src: "/games/congo-clash.webp", alt: "Congo Clash" }, // Asumiendo nuevas imágenes de juegos
          { src: "/games/pot-of-fortune.webp", alt: "Pot Of Fortune" },
          { src: "/games/beware-the-deep.webp", alt: "Beware the deep" },
          { src: "/games/tomb-of-gold.webp", alt: "Tomb of Gold" },
          { src: "/games/Mega-bonanza.webp", alt: "Mega Bonanza" },
          { src: "/games/sugar-rush.webp", alt: "Sugar Rush" },
          { src: "/games/Joker-jewels.webp", alt: "Joker Jewels" },

        ]
      }
    },
  ],
  theme: {
    background: { type: 'image', value: '/backgrounds/bg_notice.webp' }, // Fondo de casino
    heroContainer: { style: 'blurred-box', borderColor: '#FFD700' }, // Dorado
    palette: {
      primary: '#FFD700', // Dorado
      secondary: '#8B0000', // Rojo oscuro
      textOnDark: '#FFFFFF',
      textOnLight: '#000000',
    },
    fonts: {
      headings: 'Montserrat',
      body: 'Open Sans',
    }
  }
};

