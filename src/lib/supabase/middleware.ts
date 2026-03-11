import { createServerClient } from '@supabase/ssr';

export async function updateSession(request: Request) {
  // Creamos una respuesta mutable
  const response = new Response();

  const supabase = createServerClient(
    import.meta.env.PUBLIC_SUPABASE_URL!,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          const cookieHeader = request.headers.get('cookie') || '';
          return cookieHeader
            .split(';')
            .map(cookie => {
              const [name, ...rest] = cookie.trim().split('=');
              return { name, value: rest.join('=') };
            })
            .filter(c => c.name);
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            // Opciones básicas, puedes expandir según tus necesidades
            let cookieStr = `${name}=${value}; Path=/; HttpOnly`;
            if (options?.maxAge) cookieStr += `; Max-Age=${options.maxAge}`;
            if (options?.secure) cookieStr += `; Secure`;
            if (options?.sameSite) cookieStr += `; SameSite=${options.sameSite}`;
            response.headers.append('Set-Cookie', cookieStr);
          });
        },
      },
    }
  );

  // Obtiene el usuario autenticado
  const { data: { user } } = await supabase.auth.getUser();

  const url = new URL(request.url);

  if (
    !user &&
    !url.pathname.startsWith('/') &&
    !url.pathname.startsWith('/auth') &&
    !url.pathname.startsWith('/error')
  ) {
    // Redirige a login si no hay usuario
    return Response.redirect(`${url.origin}/`, 302);
  }

  // Devuelve la response con las cookies seteadas (si corresponde)
  return response;
}