import { defineMiddleware } from 'astro:middleware';
import { createSupabaseClient } from './lib/supabase/server';



export const onRequest = defineMiddleware(async (context, next) => {
  // Proteger rutas /admin
  if (context.url.pathname.startsWith('/admin')) {
    const supabase = createSupabaseClient(context.cookies);

    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      // Si no hay sesión, redirigir al login
      return context.redirect('/');
    }

    // Almacenar la sesión en locals para usarla en las páginas
    context.locals.session = session;
  }
  return next();
});