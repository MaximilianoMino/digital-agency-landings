import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const SUPABASE_URL = process.env.PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_KEY = process.env.PUBLIC_SUPABASE_SERVICE_KEY!;

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

// Configuración original por landing
const FIXES: Record<string, { background: any; logo: any }> = {
  'mb-landing-001': {
    background: { type: 'color', value: '#51158C' }, // Morado original
    logo: { src: "https://ganamos.net/img/src/features/home/desktop/HomeMainSlots/img/crash-icon.png", alt: "Logo de la Marca" },
  },
  'mb-landing-002': {
    background: { type: 'color', value: '#51158C' }, // Morado original
    logo: { src: "/logos/ganamos.webp", alt: "GANAMOS" }, // Logo local
  },
  'mb-landing-003': {
    background: { type: 'color', value: '#51158C' }, // Morado original
    logo: { src: "/logos/ganamos.webp", alt: "GANAMOS" }, // Logo local
  },
};

async function fixBackgroundsAndLogos() {
  console.log('🔧 Corrigiendo backgrounds y logos...\n');

  for (const [slug, fix] of Object.entries(FIXES)) {
    console.log(`\n📋 Procesando: brzo/${slug}`);

    const { data: landing, error } = await supabase
      .from('landings')
      .select('id, config')
      .eq('client_slug', 'brzo')
      .eq('slug', slug)
      .maybeSingle();

    if (error || !landing) {
      console.error(`  ❌ Error o no encontrado: ${error?.message || 'no existe'}`);
      continue;
    }

    const currentConfig = landing.config as any;

    // Actualizar theme.background y logo
    const newConfig = {
      ...currentConfig,
      theme: {
        ...currentConfig.theme,
        background: fix.background,
      },
      logo: fix.logo,
      // También actualizar casinoNeon.logo para que use el logo correcto
      sections: currentConfig.sections?.map((s: any) => {
        if (s.type === 'hero' && s.data.casinoNeon) {
          return {
            ...s,
            data: {
              ...s.data,
              casinoNeon: {
                ...s.data.casinoNeon,
                logo: fix.logo,
              },
            },
          };
        }
        return s;
      }),
    };

    const { error: updateError } = await supabase
      .from('landings')
      .update({ config: newConfig })
      .eq('id', landing.id);

    if (updateError) {
      console.error(`  ❌ Error: ${updateError.message}`);
    } else {
      console.log(`  ✅ Corregido:`);
      console.log(`     - Background: ${fix.background.type} (${fix.background.value})`);
      console.log(`     - Logo: ${fix.logo.src}`);
    }
  }

  console.log('\n✨ Corrección completada');
}

fixBackgroundsAndLogos().catch(console.error);