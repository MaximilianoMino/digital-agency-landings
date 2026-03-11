import type { LandingConfig } from '../types';

export const config: LandingConfig = {
  seo: {
    title: "DemoClient - Oferta Especial",
    description: "Descubre nuestra oferta especial con bonos increíbles y retiros rápidos.",
  },
  tracking: {
    facebookPixelId: "YOUR_FACEBOOK_PIXEL_ID", // Reemplazar con el ID real
  },
  logo: {
    src: "/logos/mb-agencia-digital-logo.png", // Ejemplo de logo, reemplazar si es necesario
    alt: "Logo de DemoClient",
  },
  sections: [
    {
      type: 'hero',
      data: {
        title: "¡Gana a lo Grande con DemoClient!",
        subtitle: "Bonos Exclusivos y Retiros Rápidos Garantizados",
        buttonText: "¡REGÍSTRATE Y GANA!",
        whatsappNumber: ["5491123456789"], // Reemplazar con el número de WhatsApp del cliente
        whatsappMessage: "Hola! Quiero información sobre la oferta especial de DemoClient.",
        buttonEffect: 'pulse',
        trustPilotInfo: true,
        verifiedPlatformText: true,
      }
    },
    {
      type: 'gameCarousel',
      data: {
        title: "Nuestros Juegos Más Populares",
        games: [
          { src: "/games/olympus.webp", alt: "Gates of Olympus" },
          { src: "/games/sweet-bonanza.webp", alt: "Sweet Bonanza" },
          { src: "/games/congo-clash.webp", alt: "Congo Clash" },
          { src: "/games/gold-party.webp", alt: "Gold Party" },
        ]
      }
    },
    {
      type: 'paymentMethods',
      data: {
        title: "Métodos de Pago Seguros",
        methods: [
          { src: "/payment/mercado-pago.webp", alt: "Mercado Pago" },
          { src: "/payment/uala-seeklogo.webp", alt: "Ualá" },
          { src: "/payment/bank-method.webp", alt: "Transferencia Bancaria" },
        ]
      }
    },
  ],
  theme: {
    background: { type: 'video', value: '/backgrounds/casino-video.mp4' }, // O 'color', 'image'
    heroContainer: { style: 'blurred-box' },
    palette: {
      primary: '#FFD700', // Dorado
      secondary: '#8B0000', // Rojo oscuro
      textOnDark: '#FFFFFF',
      textOnLight: '#333333',
    },
    fonts: {
      headings: 'Impact', // Ejemplo de fuente, asegurar que esté disponible
      body: 'Arial',
    }
  }
};