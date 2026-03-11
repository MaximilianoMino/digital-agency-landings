import type { APIRoute } from "astro";
import { createClient } from "@supabase/supabase-js";

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const client_slug = url.searchParams.get("client");
  const slug = url.searchParams.get("slug");

  if (!client_slug || !slug) {
    return new Response("Missing parameters", { status: 400 });
  }

  const supabase = createClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY
  );

  // 1️⃣ Obtener landing
  const { data: landing, error } = await supabase
    .from("landings")
    .select("id, config")
    .eq("client_slug", client_slug)
    .eq("slug", slug)
    .maybeSingle();

  if (error || !landing) {
    console.error("❌ Landing no encontrada:", error);
    return new Response("Landing not found", { status: 404 });
  }

  console.log("✅ Landing encontrada:", landing.id);

  // 2️⃣ Extraer números
  const hero = landing.config.sections.find((s: any) => s.type === "hero");
  if (!hero || !hero.data.whatsappNumber) {
    return new Response("No WhatsApp numbers found", { status: 400 });
  }

  const rawNumbers = hero.data.whatsappNumber;
  const numbers: string[] = Array.isArray(rawNumbers)
    ? rawNumbers
    : typeof rawNumbers === "string"
    ? rawNumbers
        .split(",")
        .map((n: string) => n.trim())
        .filter(Boolean)
    : [];

  console.log("📞 Números procesados:", numbers);

  // ⚠️ VALIDACIÓN CRÍTICA: Array vacío
  if (numbers.length === 0) {
    console.error("❌ No hay números válidos configurados");
    return new Response("No valid WhatsApp numbers", { status: 400 });
  }

  // 3️⃣ Llamar a la función con BIGINT
  const { data: currentIndex, error: rpcError } = await supabase.rpc(
    "increment_whatsapp_rr",
    {
      landing_id_param: landing.id, // Ya es BIGINT, no convertir
      numbers_count: numbers.length,
    }
  );

  if (rpcError) {
    console.error("❌ Error en RPC:", rpcError);
    return new Response("Internal error", { status: 500 });
  }

  const selectedIndex = (currentIndex ?? 0) % numbers.length;
  const number = numbers[selectedIndex];

  console.log(`✅ Round-robin: índice ${selectedIndex} → ${number}`);

  // 4️⃣ Tracking de clicks
  const sanitizedNumber = String(number).replace(/\D/g, "");

  const { data: numberRows } = await supabase
    .from("landing_whatsapp_numbers")
    .select("id, phone_number, clicks")
    .eq("landing_id", landing.id);

  if (numberRows && numberRows.length > 0) {
    const match = numberRows.find((row) => {
      const dbSanitized = String(row.phone_number).replace(/\D/g, "");
      return dbSanitized === sanitizedNumber;
    });

    if (match) {
      await supabase
        .from("landing_whatsapp_numbers")
        .update({
          clicks: match.clicks + 1,
          last_served_at: new Date().toISOString(),
        })
        .eq("id", match.id);

      console.log(`🔢 Clicks: ${match.clicks} → ${match.clicks + 1}`);
    }
  }

  // 5️⃣ Redirección
  const text = encodeURIComponent(hero.data.whatsappMessage || "");
  const redirectUrl = `https://wa.me/${number}?text=${text}`;

  console.log("🔗 Redireccionando a:", redirectUrl);

  return Response.redirect(redirectUrl, 302);
};
