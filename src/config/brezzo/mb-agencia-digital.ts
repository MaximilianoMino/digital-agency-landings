import type { LandingConfig } from '../types.ts';

const COLORS = {
  navy: '#0b0f3b',
  navySolid: '#0b0f3b',
  royal: '#2e4bff',      // azul protagonista (acento)
  purple: '#8b5cf6',     // púrpura para gradientes
  lightBlue: '#60a5fa',  // azul claro para iconos
  grayLight: '#e6e8f0',  // textos sobre fondos oscuros
  grayDark: '#2b2b2b',   // textos sobre fondos claros
  green: '#10b981',      // verde para WhatsApp
};

export const config: LandingConfig = {
  seo: {
    title: "MB Agency - Agencia de Marketing Digital para iGaming",
    description: "Especialistas en campañas de performance marketing para casinos online. Tráfico cualificado, alto volumen y resultados medibles.",
  },
  tracking: { facebookPixelId: "656015746842043" },
  logo: { src: '/logos/mb-agencia-digital-logo.png', alt: 'MB Agency' },
  sections: [
    {
      type: 'hero',
      data: {
         title: "Campañas de Alto Rendimiento",
         subtitle: "PUBLICIDAD PARA PANEL",
        buttonText: "Hablar por WhatsApp",
        whatsappNumber: ["5493533498958"],
        whatsappMessage: "Hola! Necesito publiciadad para mi panel",
          buttonEffect: 'pulse',
          trustPilotInfo: false,
          verifiedPlatformText: false,
      }
    },
    {
      type: 'services',
      data: {
        services: [
          {
            icon: "🎯",
            title: "Performance Marketing",
            description: "Campañas optimizadas para maximizar conversiones y minimizar costos de adquisición",
            features: ["Facebook Ads", "Native Advertising", "Affiliate Marketing"]
          },
          {
            icon: "👥",
            title: "Gestión de Paneles",
            description: "Administración completa de tus paneles de afiliados y redes de marketing",
            features: ["Optimización CPA", "Análisis de Tráfico", "Gestión de Ofertas", "Reporting Avanzado"]
          },
          {
            icon: "⚡",
            title: "Automatización",
            description: "Sistemas automatizados para escalar tus campañas de manera eficiente",
            features: ["Bidding Automático", "Segmentación IA", "Optimización 24/7", "Alertas en Tiempo Real"]
          }
        ]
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
        text: "📈 ¿Listo para escalar tus campañas? Escribime por whatsapp",
      }
    },
  ],
  theme: {
    background: { type: 'color', value: COLORS.navy },
    heroContainer: {
      style: 'transparent',
      backgroundColor: 'rgba(26,32,53,0.80)',
      borderColor: 'rgba(255,255,255,0.08)',
    },
    palette: {
      primary: COLORS.lightBlue,
      secondary: COLORS.purple,
      textOnDark: COLORS.grayLight,
      textOnLight: COLORS.navySolid,
    },
    fonts: { headings: 'Inter', body: 'Inter' },
  },
};