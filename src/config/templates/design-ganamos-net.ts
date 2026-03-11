import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "GANAMOS.NET - Bono 15%",
    description: "Recibe un bono del 15% en tu primer depósito. ¡Juega ahora!",
  },
  tracking: {
    facebookPixelId: "YOUR_FACEBOOK_PIXEL_ID",
  },
  sections: [
    {
      type: 'hero',
      data: {
        variant: 'character_vip', // Assuming a default hero variant for this design
        topBanner: { text: "ACCESO VIP EXCLUSIVO", style: "attention" },
        title: "BONO 15%",
        subtitle: "Escribinos apretando el botón de abajo",
        buttonText: "OBTENER MI BONO AHORA",
        characterImage: { src: "/logos/logo-bet-new.webp", alt: "Ganamos.net Logo" }, // Placeholder, adjust as needed
        additionalBadges: [
          { text: "Registro seguro y verificado", icon: "heroicons:check-circle-solid", style: "verified" },
          { text: "SSL", icon: "heroicons:lock-closed-solid", style: "default" },
          { text: "SEGURO", icon: "heroicons:shield-check-solid", style: "default" },
          { text: "24/7", icon: "heroicons:clock-solid", style: "default" },
        ],
        paymentMethodsInHero: [
          { src: "/payment/bank-method.webp", alt: "Banco" },
          { src: "/payment/mercado-pago.webp", alt: "Mercado Pago" },
          { src: "/payment/uala-seeklogo.webp", alt: "Ualá" },
        ],
        minDepositText: "Mínimo de carga: $2000",
        bottomBanner: {
          text: "OFERTA VÁLIDA POR 24HS - ¡NO TE LA PIERDAS!",
          style: "offer" // Cambiado a 'offer'
        }
       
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
    background: { type: 'image', value: '/backgrounds/bg_rg.webp' }, // Dark purple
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