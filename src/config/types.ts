// Tipos compartidos para la configuración de landings

export interface HeroData {
  variant?: "default" | "bonus_whatsapp" | "character_vip" | "joker_carousel" | "casino_neon"; // Nuevo: Define el layout principal del Hero
  title?: string; // Ahora opcional, ya que algunos diseños pueden tener un mainOfferTitle
  titleClassName?: string;
  subtitle?: string; // Ahora opcional
  subtitleClassName?: string;
  buttonText?: string; // Ahora opcional
  whatsappNumber?: string[]; // Ahora opcional
  whatsappMessage?: string; // Ahora opcional
  buttonEffect?: "pulse" | "shine" | "pulse_shine" | "none";
  trustPilotInfo?: boolean; // Ahora opcional
  verifiedPlatformText?: boolean; // Ahora opcional
  buttonStyle?: "default" | "azulatino" | "green" | "transparent";
  // Nuevas propiedades para banners
  topBanner?: { text: string; style: "attention" | "info" | "verified" };
  bottomBanner?: { text: string; style: "offer" | "info" };

  // Nuevas propiedades para imágenes de personajes
  characterImage?: { src: string; alt: string };

  // Nuevas propiedades para badges adicionales
  additionalBadges?: {
    text: string;
    icon?: string;
    style: "verified" | "payment" | "default";
  }[];

  // Nuevas propiedades para métodos de pago y texto de depósito en el Hero
  paymentMethodsInHero?: { src: string; alt: string }[];
  minDepositText?: string;

  // Nuevas propiedades para la oferta principal

  mainOfferTitleBorder?: string; // Texto con borde alrededor del título principal

  // Nuevas propiedades para botones
  secondaryButton?: { text: string; link: string; style: "vip" | "default" }; // Para botones secundarios como "ACCESO VIP"
  form?: {
    placeholder: string;
    buttonText: string;
  };

  // Casino Neon variant - estructura completa configurable
  casinoNeon?: {
    logo?: { src: string; alt: string };
    statusBadge?: { text: string; dotColor?: "green" | "red" | "yellow" };
    titleLines?: [string, string]; // ["CREÁ TU", "USUARIO"]
    card?: {
      instructionTitle: string;
      instructionSubtitle: string;
      steps: { number: number; title: string; subtitle: string }[];
      ctaText: string;
    };
    footer?: {
      legalText: string;
      badges: string[];
      finalText: string;
    };
  };
}

export interface GameCarouselData {
  title?: string;
  games: { src: string; alt: string }[];
}

export interface PaymentMethodsData {
  title?: string;
  methods: { src: string; alt: string }[];
}

export interface WinnerToastData {
  enabled: boolean;
  color?: string;
  winners: {
    nombre: string;
    premio: string;
    ubicacion: string;
    tiempo: string;
  }[];
}

export interface StickyBannerData {
  enabled: boolean;
  text: string;
  textColor?: string;
  bgColor?: string;
}

export interface BackgroundData {
  starCount: number;
}

export interface StatsData {
  stats: {
    number: string;
    label: string;
  }[];
}

export interface ServicesData {
  services: {
    icon: string;
    title: string;
    description: string;
    features: string[];
  }[];
}

export interface CTAHeroData {
  title: string;
  description: string;
  primaryButton: {
    text: string;
    icon: string;
    action: string;
  };
  secondaryButton: {
    text: string;
    icon: string;
    action: string;
  };
}

export interface TestimonialData {
  title: string;
  testimonials: {
    name: string;
    rating: number; // 1-5 stars
    comment: string;
    verified?: boolean;
  }[];
}

export type Section =
  | { type: "hero"; data: HeroData }
  | { type: "gameCarousel"; data: GameCarouselData }
  | { type: "paymentMethods"; data: PaymentMethodsData }
  | { type: "winnerToast"; data: WinnerToastData }
  | { type: "stickyBanner"; data: StickyBannerData }
  | { type: "background"; data: BackgroundData }
  | { type: "stats"; data: StatsData }
  | { type: "services"; data: ServicesData }
  | { type: "ctaHero"; data: CTAHeroData }
  | { type: "testimonials"; data: TestimonialData };

export interface Palette {
  primary: string;
  secondary: string;
  textOnDark: string;
  textOnLight: string;
}

export interface Fonts {
  headings: string;
  body: string;
}

export interface ThemeConfig {
  background: {
    type: "color" | "image" | "animated" | "video";
    value: string;
    overlayOpacity?: number;
    fit?: "cover" | "contain"; // NUEVO
    position?: "center" | "top" | "bottom" | "left" | "right"; // NUEVO
    poster?: string; // NUEVO (solo video)
  };
  heroContainer: {
    style: "blurred-box" | "transparent" | "solid-box";
    backgroundColor?: string;
    borderColor?: string;
  };
  palette: Palette;
  fonts: Fonts;
}

export interface TrackingConfig {
  facebookPixelId?: string;
}

export interface LandingConfig {
  seo: { title: string; description: string };
  tracking: TrackingConfig;
  logo?: { src: string; alt: string };
  sections: Section[];
  theme: ThemeConfig;
  templateSlug?: string; // Nuevo: Slug de la plantilla de página completa a usar
}
