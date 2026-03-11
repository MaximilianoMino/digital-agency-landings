import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "CASINOPRO - Obtené un 50% en tu primer depósito",
    description: "Escribinos apretando el botón de abajo. Atención y retiros las 24 HS.",
  },
  tracking: {
    facebookPixelId: "YOUR_FACEBOOK_PIXEL_ID",
  },
  sections: [
    {
      type: 'hero',
      data: {
        variant: 'default',
        topBanner: { text: "CASINOPRO", style: "attention" }, // Placeholder, adjust style as needed
        title: "Obtené un 50%",
        subtitle: "en tu primer depósito",
        buttonText: "WHATSAPP OFICIAL",
        characterImage: { src: "/public/logos/modalMaskot.webp", alt: "CasinoPro Logo" }, // Placeholder, adjust as needed
        additionalBadges: [
          { text: "Verificado por WhatsApp", icon: "heroicons:check-circle-solid", style: "verified" },
          { text: "ATENCIÓN Y RETIROS LAS 24 HS", icon: "heroicons:clock-solid", style: "default" },
        ],
        secondaryButton: { text: "ACCESO VIP", link: "#", style: "vip" },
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
    background: { type: 'color', value: '#2A0A4A' }, // Dark purple
    heroContainer: { style: 'blurred-box', borderColor: '#FFD700' }, // Yellow border for contrast
    palette: {
      primary: '#FFD700', // Yellow for highlights
      secondary: '#4A0A7A', // Darker purple for accents
      textOnDark: '#FFFFFF',
      textOnLight: '#000000',
    },
    fonts: {
      headings: 'Poppins',
      body: 'Open Sans',
    }
  }
};