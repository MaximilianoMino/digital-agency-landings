import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "TRUSTBET - Bono de Bienvenida 50%",
    description: "Plataforma verificada. Recibe un bono del 50% en tu primer depósito.",
  },
  tracking: {
    facebookPixelId: "YOUR_FACEBOOK_PIXEL_ID",
  },
  sections: [
    {
      type: 'hero',
      data: {
        variant: 'default',
        topBanner: { text: "PLATAFORMA VERIFICADA", style: "verified" },
        title: "TRUSTBET",
        subtitle: "Recibe un bono del 50% en tu primer depósito",
        trustPilotInfo:true,
        buttonText: "Hablar Con Agente",
        additionalBadges: [
          { text: "Retiros procesados en menos de 2 horas", icon: "heroicons:clock-solid", style: "default" },
        ],
        paymentMethodsInHero: [
          { src: "/payment/mercado-pago.webp", alt: "Mercado Pago" },
          { src: "/payment/uala-seeklogo.webp", alt: "Ualá" },
        ],
      }
    },
    {
      type: 'ctaHero', // Using CTAHero for the WhatsApp section
      data: {
        title: "WHATSAPP SEGURO",
        description: "", // No description needed for this design
        primaryButton: {
          text: "WHATSAPP SEGURO",
          icon: "heroicons:chat-bubble-left-right-solid", // Placeholder icon
          action: "whatsapp", // Custom action for WhatsApp
        },
        secondaryButton: {
          text: "",
          icon: "",
          action: "",
        },
      }
    },
    {
      type: 'testimonials',
      data: {
        title: "LO QUE DICEN NUESTROS USUARIOS",
        testimonials: [
          { name: "Martín R.", rating: 5, comment: "Cobré en menos de 2 horas. 100% recomendable y seguro.", verified: true },
          { name: "Lucía G.", rating: 5, comment: "El mejor casino que probé. La atención es excelente.", verified: true },
          { name: "Diego M.", rating: 5, comment: "Llevo 3 meses jugando y siempre retiro sin problemas.", verified: true },
        ]
      }
    },

     {
      type: 'stickyBanner',
      data: {
        enabled: true,
        text: "Más de 10,000 usuarios activos | Encriptación SSL • Datos protegidos",
        textColor: "text-white!",
        bgColor: "bg-green-600!",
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
    background: { type: 'image', value: '/backgrounds/casino-bg-slots-machines.webp' }, // Dark blue
    heroContainer: { style: 'blurred-box', backgroundColor: '#2A3B5A', borderColor: '#FFD700' }, // Darker blue with yellow border
    palette: {
      primary: '#FFD700', // Yellow for highlights
      secondary: '#4A6B9A', // Lighter blue for accents
      textOnDark: '#FFFFFF',
      textOnLight: '#000000',
    },
    fonts: {
      headings: 'Poppins',
      body: 'Open Sans',
    }
  }
};