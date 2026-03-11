import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "Bono +25% - ¡Juega y Gana!",
    description: "Obtén un 25% de bono extra en todas tus cargas. ¡Escríbenos por WhatsApp!",
  },
  tracking: {
    facebookPixelId: "YOUR_FACEBOOK_PIXEL_ID",
  },
  sections: [
    {
      type: 'hero',
      data: {
        variant: 'bonus_whatsapp',
        title: "200% EXTRA EN TODAS LAS CARGAS",
        subtitle: "Escribinos ahora apretando en el botón de abajo",
        buttonText: "WhatsApp",
        whatsappNumber: ["5491123456789"],
        whatsappMessage: "Hola! Quiero mi bono del 25%!",
        buttonEffect: 'pulse',
        additionalBadges: [
          { text: "Verificado por WhatsApp", icon: "logos:whatsapp-icon", style: "verified" }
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
    background: { type: 'video', value: '/backgrounds/dados_rodando.mp4' }, // Asumiendo un fondo animado de estrellas
    heroContainer: { style: 'blurred-box', backgroundColor: '#2a005a' }, // Fondo morado oscuro para el contenedor
    palette: {
      primary: '#FFD700', // Dorado para el bono
      secondary: '#4B0082', // Morado oscuro
      textOnDark: '#FFFFFF',
      textOnLight: '#000000',
    },
    fonts: {
      headings: 'Impact',
      body: 'Arial',
    }
  }
};