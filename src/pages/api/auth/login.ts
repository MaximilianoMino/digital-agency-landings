import type { APIRoute } from 'astro';
import { createSupabaseClient } from '@/lib/supabase/server';
export const prerender = false
export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const formData = await request.formData();
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();

  if (!email || !password) {
    return new Response('Email y contraseña son requeridos', { status: 400 });
  }

  const supabase = createSupabaseClient(cookies); // Creamos cliente que entiende cookies de Astro
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
   return new Response(error.message, { status: 401 }); 
  }

  // Si el login es exitoso, la librería ya ha establecido la cookie de sesión.
  // No necesitamos redirigir desde la API, el cliente lo hará.
  return new Response('Login successful');
};