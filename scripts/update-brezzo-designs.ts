import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const SUPABASE_URL = process.env.PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_KEY = process.env.PUBLIC_SUPABASE_SERVICE_KEY!;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

const TARGET_SLUGS = ['mb-landing-001', 'mb-landing-002', 'mb-landing-003'];
const CLIENT_SLUG = 'brzo';

const NEW_PALETTE = {
  primary: '#d946ef',
  secondary: '#a855f7',
  textOnDark: '#ffffff',
  textOnLight: '#09090b',
};

const NEW_FONTS = {
  headings: 'Poppins',
  body: 'Poppins',
};

const NEW_CASINO_NEON_CONFIG_BASE = {
  statusBadge: { text: "Atención disponible", dotColor: "green" },
  titleLines: ["CREÁ TU", "USUARIO"],
  card: {
    instructionTitle: "ACCESO SIMPLE Y DIRECTO",
    instructionSubtitle: "Te derivamos por WhatsApp con una persona disponible para ayudarte.",
    steps: [
      { number: 1, title: "Tocá el botón", subtitle: "Se abre WhatsApp automáticamente." },
      { number: 2, title: "Recibí atención personalizada", subtitle: "Un asesor disponible continúa el proceso." },
      { number: 3, title: "Activá tu usuario", subtitle: "Proceso rápido desde el celular." },
    ],
    ctaText: "🚀 CREAR MI USUARIO",
  },
  footer: {
    legalText: "Servicio exclusivo para mayores de 18 años.",
    badges: ["+18", "WhatsApp", "Atención rápida"],
    finalText: "Usá la plataforma de manera responsable.",
  },
};

async function updateLandingDesign() {
  console.log('🔄 Iniciando migración de landings Brezzo...\n');

  for (const slug of TARGET_SLUGS) {
    console.log(`\n📋 Procesando: ${CLIENT_SLUG}/${slug}`);

    const { data: landing, error } = await supabase
      .from('landings')
      .select('id, config')
      .eq('client_slug', CLIENT_SLUG)
      .eq('slug', slug)
      .maybeSingle();

    if (error) {
      console.error(`  ❌ Error consultando: ${error.message}`);
      continue;
    }

    if (!landing) {
      console.warn(`  ⚠️ Landing no encontrada, saltando...`);
      continue;
    }

    const currentConfig = landing.config as any;

    // Preservar datos funcionales del hero
    const preservedHeroData = {
      whatsappNumber: currentConfig.sections?.find((s: any) => s.type === 'hero')?.data?.whatsappNumber,
      whatsappMessage: currentConfig.sections?.find((s: any) => s.type === 'hero')?.data?.whatsappMessage,
      buttonText: currentConfig.sections?.find((s: any) => s.type === 'hero')?.data?.buttonText,
    };

    // Preservar otras secciones
    const preservedWinnerToast = currentConfig.sections?.find((s: any) => s.type === 'winnerToast')?.data;
    const preservedGameCarousel = currentConfig.sections?.find((s: any) => s.type === 'gameCarousel')?.data;
    const preservedPaymentMethods = currentConfig.sections?.find((s: any) => s.type === 'paymentMethods')?.data;
    const preservedStickyBanner = currentConfig.sections?.find((s: any) => s.type === 'stickyBanner')?.data;
    const preservedBackground = currentConfig.sections?.find((s: any) => s.type === 'background')?.data;

    // Preservar theme.background original (color, image, animated, video)
    const preservedBackgroundTheme = currentConfig.theme?.background || { type: 'color', value: '#09090b' };

    // Preservar logo original
    const preservedLogo = currentConfig.logo || { src: "/logos/ganamos.webp", alt: "GANAMOS" };

    // Config casino_neon con logo preservado
    const casinoNeonConfig = {
      ...NEW_CASINO_NEON_CONFIG_BASE,
      logo: preservedLogo,
    };

    // Nuevo theme: preservar background original, actualizar palette/fonts/heroContainer
    const newTheme = {
      background: preservedBackgroundTheme,
      heroContainer: { style: 'transparent' },
      palette: NEW_PALETTE,
      fonts: NEW_FONTS,
    };

    const newConfig = {
      seo: currentConfig.seo,
      tracking: currentConfig.tracking,
      logo: preservedLogo,
      theme: newTheme,
      sections: [
        {
          type: 'hero',
          data: {
            variant: 'casino_neon',
            ...preservedHeroData,
            casinoNeon: casinoNeonConfig,
          },
        },
        preservedWinnerToast && {
          type: 'winnerToast',
          data: {
            ...preservedWinnerToast,
            color: 'zinc-800',
          },
        },
        preservedGameCarousel && {
          type: 'gameCarousel',
          data: preservedGameCarousel,
        },
        preservedPaymentMethods && {
          type: 'paymentMethods',
          data: preservedPaymentMethods,
        },
        preservedStickyBanner && {
          type: 'stickyBanner',
          data: {
            ...preservedStickyBanner,
            bgColor: 'violet-500/20',
            textColor: 'text-white',
          },
        },
        preservedBackground && {
          type: 'background',
          data: preservedBackground,
        },
      ].filter(Boolean),
    };

    const { error: updateError } = await supabase
      .from('landings')
      .update({ config: newConfig })
      .eq('id', landing.id);

    if (updateError) {
      console.error(`  ❌ Error actualizando: ${updateError.message}`);
    } else {
      console.log(`  ✅ Actualizada correctamente`);
      console.log(`     - Hero: casino_neon (whatsappNumber preservado: ${!!preservedHeroData.whatsappNumber})`);
      console.log(`     - Theme background: ${preservedBackgroundTheme.type} (${preservedBackgroundTheme.value})`);
      console.log(`     - Logo: ${preservedLogo.src}`);
      console.log(`     - WinnerToast: ${preservedWinnerToast ? 'sí' : 'no'}`);
      console.log(`     - GameCarousel: ${preservedGameCarousel ? 'sí' : 'no'}`);
      console.log(`     - PaymentMethods: ${preservedPaymentMethods ? 'sí' : 'no'}`);
      console.log(`     - StickyBanner: ${preservedStickyBanner ? 'sí' : 'no'}`);
      console.log(`     - Background section: ${preservedBackground ? 'sí' : 'no'}`);
    }
  }

  console.log('\n✨ Migración completada');
}

updateLandingDesign().catch(console.error);