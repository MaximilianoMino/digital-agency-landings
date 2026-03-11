import type { APIRoute } from 'astro';
import { createSupabaseClient } from '@/lib/supabase/server';
import { set } from 'lodash-es';

export const prerender = false;
export const POST: APIRoute = async ({ request, cookies }) => {
  const supabase = createSupabaseClient(cookies);

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return new Response('No autorizado', { status: 401 });

  const { landingId, updatedFields } = await request.json();
  if (!landingId || !updatedFields) return new Response('Faltan datos', { status: 400 });

  // 1. LEER la config actual
  const { data: currentLanding, error: fetchError } = await supabase
    .from('landings')
    .select('config')
    .eq('id', landingId)
    .single();

  if (fetchError || !currentLanding) {
    return new Response('Landing no encontrada', { status: 404 });
  }

  let newConfig = JSON.parse(JSON.stringify(currentLanding.config)); // Copia profunda

  // 2. MODIFICAR usando los datos del formulario
  for (const path in updatedFields) {
    // Manejo especial para datos de secciones como "hero.title"
    if (path.startsWith('hero.')) {
      const heroSection = newConfig.sections.find((s:any) => s.type === 'hero');
      if (heroSection) {
        const fieldKey = path.split('.')[1]; // Extrae "title" de "hero.title"
        set(heroSection.data, fieldKey, updatedFields[path]);
      }
    }
      else if(path.startsWith('stickyBanner.')) {
      const stickyBannerSection = newConfig.sections.find((s:any) => s.type === 'stickyBanner');
      if (stickyBannerSection) {
        const fieldKey = path.split('.')[1]; // Extrae "text" de "stickyBanner.text"
        set(stickyBannerSection.data, fieldKey, updatedFields[path]);
        }
      }
      
     else {
      // Usa lodash.set para manejar paths anidados como "tracking.facebookPixelId"
      set(newConfig, path, updatedFields[path]);
    }
  }

  // 3. ESCRIBIR
  const { error: updateError } = await supabase
    .from('landings')
    .update({ config: newConfig })
    .eq('id', landingId);

  if (updateError ) {
    console.error('Error al actualizar:', updateError );
    return new Response('Error del servidor', { status: 500 });
  }

  return new Response('Actualizado con éxito', { status: 200 });
};