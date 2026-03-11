# Digital Agency Landings - Sistema de Landing Pages para Casinos

## 📋 Descripción del Proyecto

Este es un sistema completo de generación de landing pages para casinos desarrollado con **Astro**, **TypeScript** y **Tailwind CSS**. El proyecto permite crear múltiples landing pages personalizadas desde configuraciones centralizadas, cada una optimizada para conversión y dirigida a diferentes clientes o campañas.

## 🏗️ Estructura del Proyecto

```
digital-agency-landings/
├── astro.config.mjs              # Configuración de Astro
├── package.json                  # Dependencias del proyecto
├── tailwind.config.js            # Configuración de Tailwind CSS
├── tsconfig.json                 # Configuración de TypeScript
├── public/                       # Assets estáticos
│   ├── backgrounds/              # Videos e imágenes de fondo
│   ├── games/                    # Imágenes de juegos de casino
│   ├── logos/                    # Logos de clientes
│   ├── payment/                  # Métodos de pago
│   └── examples/                 # Imágenes de ejemplo
├── src/
│   ├── components/               # Componentes reutilizables
│   │   ├── features/             # Componentes específicos de casino
│   │   ├── sections/             # Secciones de página
│   │   ├── ui/                   # Componentes de interfaz
│   │   └── utils/                # Utilidades y renderizadores
│   ├── config/                   # Configuraciones de landing pages
│   │   ├── brezzo/               # Configuraciones del cliente Brezzo
│   │   ├── mapelle/              # Configuraciones del cliente Mapelle
│   │   ├── nuevo/                # Configuraciones de nuevos clientes
│   │   ├── catalogo-data.ts      # Configuración del catálogo
│   │   └── types.ts              # Definiciones de tipos TypeScript
│   ├── layouts/                  # Layouts base
│   ├── lib/                      # Librerías externas (Notion API)
│   ├── pages/                    # Páginas de la aplicación
│   │   ├── admin/                # Panel de administración
│   │   ├── api/                  # APIs internas
│   │   ├── catalogo.astro        # Página de catálogo/showroom
│   │   ├── igaming/              # Landing pages dinámicas
│   │   └── index.astro           # Página principal
│   ├── styles/                   # Estilos globales
│   └── utils/                    # Utilidades generales
└── dist/                         # Build de producción
```

## 🚀 Tecnologías Utilizadas

- **Astro 5.11.0** - Framework principal
- **TypeScript** - Tipado estático
- **Tailwind CSS 3.4.17** - Framework de CSS
- **Notion API** - Integración con base de datos externa
- **Facebook Pixel** - Tracking de conversiones

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]
cd digital-agency-landings

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

### Variables de Entorno
Crear un archivo `.env` con las siguientes variables:
```env
NOTION_API_KEY=tu_api_key_de_notion
NOTION_DATABASE_ID=id_de_tu_base_de_datos
```

## 🎯 Funcionalidades Principales

### 1. Sistema de Configuración Centralizada
- **Archivos de configuración por cliente**: Cada landing page se define en un archivo TypeScript separado
- **Tipado fuerte**: Todas las configuraciones están tipadas con TypeScript
- **Reutilización de componentes**: Componentes modulares que se adaptan según la configuración

### 2. Componentes Especializados para Casinos
- **Hero Section**: Sección principal con llamadas a la acción
- **Game Carousel**: Carrusel de juegos de casino
- **Winner Toast**: Notificaciones flotantes de ganadores
- **Payment Methods**: Métodos de pago disponibles
- **Animated Background**: Fondos animados con estrellas
- **Sticky Banner**: Banner fijo en la parte inferior

### 3. Sistema de Temas Dinámicos
- **Paletas de colores personalizables**
- **Tipografías configurables**
- **Fondos múltiples**: color, imagen, video o animado
- **Estilos de contenedor**: blurred-box, transparent, solid-box

### 4. Tracking y Analytics
- **Facebook Pixel integrado**
- **Eventos de conversión personalizados**
- **Tracking de clics en WhatsApp**

## 📁 Archivos Más Importantes

### Configuraciones de Landing Pages

#### `src/config/types.ts`
```typescript
// Definiciones principales de tipos para el sistema
export interface LandingConfig {
  seo: { title: string; description: string };
  tracking: TrackingConfig;
  logo?: { src: string; alt: string };
  sections: Section[];
  theme: ThemeConfig;
}

export type Section =
  | { type: 'hero'; data: HeroData }
  | { type: 'gameCarousel'; data: GameCarouselData }
  | { type: 'paymentMethods'; data: PaymentMethodsData }
  | { type: 'winnerToast'; data: WinnerToastData }
  | { type: 'stickyBanner'; data: StickyBannerData }
  | { type: 'background'; data: BackgroundData }
  | { type: 'stats'; data: StatsData }
  | { type: 'services'; data: ServicesData }
  | { type: 'ctaHero'; data: CTAHeroData };
```

#### Ejemplo de configuración: `src/config/brezzo/mb-landing-001.ts`
```typescript
export const config: LandingConfig = {
  seo: {
    title: "Casino de Confianza",
    description: "Retiros ilimitados y bonos exclusivos. ¡Regístrate ahora y gana!",
  },
  tracking: {
    facebookPixelId: "1805352790398465",
  },
  sections: [
    {
      type: 'hero',
      data: {
        title: "Casino de Confianza",
        subtitle: "Retiros Ilimitados",
        buttonText: "¡CREA TU USUARIO!",
        whatsappNumber: "5492346456149",
        whatsappMessage: "Hola! Quiero hacer una carga con el bono del 30%",
        buttonEffect: 'pulse',
        trustPilotInfo: true,
        verifiedPlatformText: true
      }
    },
    // ... más secciones
  ],
  theme: {
    background: { type: 'color', value: '#51158C' },
    heroContainer: { style: 'blurred-box' },
    palette: {
      primary: '#bca658',
      secondary: '#0a2e2b',
      textOnDark: '#f3f4f6',
      textOnLight: '#0a2e2b',
    },
    fonts: {
      headings: 'Playfair Display',
      body: 'Montserrat',
    }
  }
};
```

### Componentes Principales

#### `src/layouts/BaseLayout.astro`
Layout base que maneja:
- Meta tags SEO
- Facebook Pixel
- Fondos dinámicos (color, imagen, video)
- Variables CSS personalizadas

```astro
---
import type { ThemeConfig, TrackingConfig } from '../config/types.ts';
import '../styles/global.css';

interface Props {
  title: string;
  description: string;
  theme: ThemeConfig;
  tracking: TrackingConfig;
  noIndex?: boolean;
}

const { title, description, theme, tracking, noIndex = false } = Astro.props;
const pixelId = tracking.facebookPixelId;
---

<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>{title}</title>
    <meta name="description" content={description} />
    
    {noIndex && <meta name="robots" content="noindex, nofollow" />}
    
    {pixelId && (
        <script is:inline define:vars={{ pixelId }}>
          // Facebook Pixel code
          fbq('init', pixelId);
          fbq('track', 'PageView');
        </script>
    )}
</head>
<body class="text-white" style={`--primary:${theme.palette.primary};--secondary:${theme.palette.secondary};`}>
  <!-- Contenedor de Fondo Dinámico -->
  <div id="background-layer" class="fixed inset-0 z-[-1]">
    {theme.background.type === 'image' && (
      <img src={theme.background.value} alt="Fondo de la página" class="absolute inset-0 w-full h-full" />
    )}
    
    {theme.background.type === 'color' && (
      <div class="w-full h-full" style={`background: ${theme.background.value};`}></div>
    )}

    {theme.background.type === 'video' && (
      <video class="absolute inset-0 w-full h-full" src={theme.background.value} autoplay loop muted playsinline>
        Tu navegador no soporta videos HTML5.
      </video>
    )}
  </div>

  <slot />
</body>
</html>
```

#### `src/components/sections/Hero.astro`
Componente principal del hero con:
- Título y subtítulo personalizables
- Botón de WhatsApp con tracking
- Badges de verificación
- Información de confianza (Trustpilot, clientes)
- Efectos de animación (pulse, shine)

```astro
---
interface Props {
  title: string;
  trustPilotInfo: boolean;
  verifiedPlatformText: boolean;
  subtitle: string;
  buttonText: string;
  whatsappNumber: string;
  whatsappMessage: string;
  pixelEventData?: {
    content_name: string;
    content_category: string;
    value: number;
  };
  containerStyle?: {
    style: "blurred-box" | "transparent" | "solid-box";
    backgroundColor?: string;
    borderColor?: string;
  };
  logo?: { src: string; alt: string };
}

const {
  title, subtitle, buttonText, verifiedPlatformText, trustPilotInfo,
  whatsappNumber, whatsappMessage, containerStyle = { style: "blurred-box" }, logo,
} = Astro.props;

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
---

<div class:list={[
  "main-container w-[95%] md:max-w-md mx-auto p-4 md:p-8 text-center space-y-6 flex flex-col items-center justify-center",
  {
    "bg-[rgba(22,12,51,0.6)] border border-white/10 rounded-3xl backdrop-blur-lg": containerStyle.style === "blurred-box",
  },
  { "bg-transparent border-none": containerStyle.style === "transparent" },
  {
    "bg-gray-900 border border-gray-700 rounded-xl": containerStyle.style === "solid-box",
  },
]}>
  <!-- Logo -->
  {logo && logo.src && (
    <div class="w-full flex justify-center my-0">
      <img src={logo.src} alt={logo.alt} class="w-1/2 md:w-1/3 rounded-full" />
    </div>
  )}
  
  <!-- Título y Verificación -->
  <div>
    <h1 class="text-4xl md:text-5xl text-yellow-400 font-extrabold my-4 uppercase">
      <span class="text-3xl md:text-5xl">🔥</span>
      {title}
    </h1>
    {verifiedPlatformText && (
      <div class="mt-3 inline-flex items-center bg-blue-600/80 text-white text-sm font-semibold px-3 py-1 rounded-full border border-blue-400">
        <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        Plataforma Verificada
      </div>
    )}
  </div>

  <!-- Beneficio Principal -->
  <p class="text-3xl font-bold text-white uppercase">{subtitle}</p>

  <!-- Botón de Llamada a la Acción -->
  <div class="space-y-4 w-full">
    <a
      id="whatsappButton"
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      class="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 text-white font-extrabold text-2xl py-6 px-6 rounded-full shadow-lg flex items-center justify-center gap-1 transition-transform duration-300 hover:scale-105 focus:outline-none animate-pulse-btn"
    >
      <span class="font-bold mr-2">{buttonText}</span>
      <span class="ml-2">
        <!-- WhatsApp Icon SVG -->
      </span>
    </a>
  </div>

  <!-- Prueba Social -->
  {trustPilotInfo && (
    <div class="flex justify-around items-top pt-4 text-sm w-full">
      <div class="text-center px-4">
        <div class="flex items-center justify-center text-yellow-400">
          ⭐⭐⭐⭐⭐
        </div>
        <p class="text-white mt-1">Calificación 4.9/5 en Trustpilot</p>
      </div>
      <div class="h-10 w-[1px] bg-white/20" />
      <div class="text-center px-4">
        <p class="font-bold text-lg text-white">+10.000 Clientes</p>
        <p class="text-white mt-1">Ganando todos los días</p>
      </div>
    </div>
  )}
</div>

<script define:vars={{ pixelEventData }}>
  const button = document.getElementById("whatsappButton");
  if (button) {
    button.addEventListener("click", () => {
      if (typeof fbq !== "undefined") {
        fbq("track", "Lead", pixelEventData);
      }
    });
  }
</script>

<style>
  @keyframes pulse-btn {
    0%, 100% {
      box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7), 0 0 0 0 rgba(34, 197, 94, 0.5);
    }
    50% {
      box-shadow: 0 0 0 12px rgba(34, 197, 94, 0.15), 0 0 0 24px rgba(34, 197, 94, 0.07);
    }
  }
  .animate-pulse-btn {
    animation: pulse-btn 1.5s infinite;
  }
</style>
```

#### `src/components/utils/SectionRenderer.astro`
Renderizador dinámico que:
- Mapea secciones de configuración a componentes
- Aplica estilos de tema
- Maneja props específicas por componente

```astro
---
import type { Section } from "../../config/types";
import GameCarousel from "../features/GameCarousel.astro";
import CTAHeroSection from "../sections/CTAHeroSection.astro";
import Hero from "../sections/Hero.astro";
import PaymentMethods from "../sections/PaymentMethods.astro";
import ServicesSection from "../sections/ServicesSection.astro";
import StatsSection from "../sections/StatsSection.astro";

interface Props {
  sections: Section[];
  theme?: {
    heroContainer?: {
      style: "blurred-box" | "transparent" | "solid-box";
      backgroundColor?: string;
      borderColor?: string;
    };
  };
  logo?: { src: string; alt: string };
}
const { sections, theme, logo } = Astro.props;
---

{
  sections.map((section) => {
    if (section.type === "hero") {
      return (
        <Hero
          {...section.data}
          containerStyle={theme?.heroContainer}
          logo={logo}
        />
      );
    }

    if (section.type === "gameCarousel") {
      return <GameCarousel games={section.data.games} />;
    }

    if (section.type === "paymentMethods") {
      return <PaymentMethods data={section.data} />;
    }

    if (section.type === "stats") {
      return <StatsSection stats={section.data.stats} />;
    }

    if (section.type === "services") {
      return <ServicesSection services={section.data.services} />;
    }

    return null;
  })
}
```

---