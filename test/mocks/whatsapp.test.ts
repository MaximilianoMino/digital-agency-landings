import { describe, it, expect, beforeEach } from "vitest";
import {
  createMockSupabaseClient,
  createTestLanding,
  createTestTracking,
  mockLandings,
  mockWhatsAppTracking,
  resetMockState,
} from "../mocks/supabase";

describe("Round Robin - Test 1.1: Primer click devuelve primer número", () => {
  let supabase: ReturnType<typeof createMockSupabaseClient>;

  beforeEach(() => {
    // Resetear estado antes de cada test
    resetMockState();

    // Crear landing de prueba con 3 números
    const testLanding = createTestLanding(
      1,
      ["5491111111111", "5492222222222", "5493333333333"],
      0 // índice inicial = 0
    );

    mockLandings.push(testLanding);

    // Crear tracking inicial (todos con 0 clicks)
    const tracking = createTestTracking(1, [
      "5491111111111",
      "5492222222222",
      "5493333333333",
    ]);

    mockWhatsAppTracking.push(...tracking);

    // Crear cliente mock
    supabase = createMockSupabaseClient();
  });

  it("Test 1.1 - debe devolver el primer número cuando el índice es 0", async () => {
    // 1️⃣ ARRANGE: Obtener la landing
    const { data: landing, error } = await supabase
      .from("landings")
      .select("id, config, whatsapp_rr_index")
      .eq("client_slug", "test-client")
      .eq("slug", "test-landing-1")
      .maybeSingle();

    // Verificar que la landing existe
    expect(error).toBeNull();
    expect(landing).not.toBeNull();
    expect(landing!.whatsapp_rr_index).toBe(0);

    // Extraer números
    const numbers = landing!.config.sections[0].data.whatsappNumber as string[];
    expect(numbers).toEqual([
      "5491111111111",
      "5492222222222",
      "5493333333333",
    ]);

    // 2️⃣ ACT: Llamar a la función RPC para obtener el índice
    const { data: currentIndex, error: rpcError } = await supabase.rpc(
      "increment_whatsapp_rr",
      {
        landing_id_param: landing!.id,
        numbers_count: numbers.length,
      }
    );

    // 3️⃣ ASSERT: Verificar resultados

    // 3.1 - La función RPC debe ejecutarse sin errores
    expect(rpcError).toBeNull();

    // 3.2 - Debe retornar índice 0 (el actual antes de incrementar)
    expect(currentIndex).toBe(0);

    // 3.3 - El número seleccionado debe ser el primero
    const selectedNumber = numbers[currentIndex!];
    expect(selectedNumber).toBe("5491111111111");

    // 3.4 - El índice en la DB debe haberse actualizado a 1
    const updatedLanding = mockLandings.find((l) => l.id === landing!.id);
    expect(updatedLanding!.whatsapp_rr_index).toBe(1);

    // 3.5 - Log de verificación (opcional, para debugging)
    console.log("✅ Test 1.1 completado:");
    console.log(`   Índice retornado: ${currentIndex}`);
    console.log(`   Número seleccionado: ${selectedNumber}`);
    console.log(`   Nuevo índice en DB: ${updatedLanding!.whatsapp_rr_index}`);
  });

  it("Test 1.2 - debe devolver el segundo número cuando el índice es 1", async () => {
    // 1️⃣ ARRANGE: Modificar el índice a 1 para simular que ya hubo un click
    mockLandings[0].whatsapp_rr_index = 1;

    const { data: landing, error } = await supabase
      .from("landings")
      .select("id, config, whatsapp_rr_index")
      .eq("client_slug", "test-client")
      .eq("slug", "test-landing-1")
      .maybeSingle();

    expect(error).toBeNull();
    expect(landing).not.toBeNull();
    expect(landing!.whatsapp_rr_index).toBe(1);

    const numbers = landing!.config.sections[0].data.whatsappNumber as string[];

    // 2️⃣ ACT: Llamar a la función RPC
    const { data: currentIndex, error: rpcError } = await supabase.rpc(
      "increment_whatsapp_rr",
      {
        landing_id_param: landing!.id,
        numbers_count: numbers.length,
      }
    );

    // 3️⃣ ASSERT: Verificar resultados

    expect(rpcError).toBeNull();

    // Debe retornar índice 1 (el actual antes de incrementar)
    expect(currentIndex).toBe(1);

    // El número seleccionado debe ser el segundo
    const selectedNumber = numbers[currentIndex!];
    expect(selectedNumber).toBe("5492222222222");

    // El índice en la DB debe haberse actualizado a 2
    const updatedLanding = mockLandings.find((l) => l.id === landing!.id);
    expect(updatedLanding!.whatsapp_rr_index).toBe(2);

    console.log("✅ Test 1.2 completado:");
    console.log(`   Índice retornado: ${currentIndex}`);
    console.log(`   Número seleccionado: ${selectedNumber}`);
    console.log(`   Nuevo índice en DB: ${updatedLanding!.whatsapp_rr_index}`);
  });

  it("Test 1.3 - debe volver al primer número después del último (ciclo completo)", async () => {
    // 1️⃣ ARRANGE: Modificar el índice a 2 (último número)
    mockLandings[0].whatsapp_rr_index = 2;

    const { data: landing, error } = await supabase
      .from("landings")
      .select("id, config, whatsapp_rr_index")
      .eq("client_slug", "test-client")
      .eq("slug", "test-landing-1")
      .maybeSingle();

    expect(error).toBeNull();
    expect(landing).not.toBeNull();
    expect(landing!.whatsapp_rr_index).toBe(2);

    const numbers = landing!.config.sections[0].data.whatsappNumber as string[];

    // 2️⃣ ACT: Llamar a la función RPC
    const { data: currentIndex, error: rpcError } = await supabase.rpc(
      "increment_whatsapp_rr",
      {
        landing_id_param: landing!.id,
        numbers_count: numbers.length,
      }
    );

    // 3️⃣ ASSERT: Verificar resultados

    expect(rpcError).toBeNull();

    // Debe retornar índice 2 (el actual antes de incrementar)
    expect(currentIndex).toBe(2);

    // El número seleccionado debe ser el tercero (último)
    const selectedNumber = numbers[currentIndex!];
    expect(selectedNumber).toBe("5493333333333");

    // ⭐ CRÍTICO: El índice debe volver a 0 (ciclo completo)
    const updatedLanding = mockLandings.find((l) => l.id === landing!.id);
    expect(updatedLanding!.whatsapp_rr_index).toBe(0);

    console.log("✅ Test 1.3 completado:");
    console.log(`   Índice retornado: ${currentIndex}`);
    console.log(`   Número seleccionado: ${selectedNumber}`);
    console.log(
      `   Nuevo índice en DB: ${
        updatedLanding!.whatsapp_rr_index
      } ← ¡Volvió a 0!`
    );
  });
});
