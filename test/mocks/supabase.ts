// Mock simple de Supabase para tests de Round Robin

export interface Landing {
  id: number;
  slug: string;
  client_slug: string;
  whatsapp_rr_index: number;
  config: {
    sections: Array<{
      type: string;
      data: {
        whatsappNumber: string | string[];
        whatsappMessage: string;
      };
    }>;
  };
}

export interface WhatsAppNumberTracking {
  id: number;
  landing_id: number;
  phone_number: string;
  clicks: number;
  last_served_at: string | null;
}

// Estado global del mock
export let mockLandings: Landing[] = [];
export let mockWhatsAppTracking: WhatsAppNumberTracking[] = [];

// Helper para resetear el estado
export function resetMockState() {
  mockLandings = [];
  mockWhatsAppTracking = [];
}

// Helper para crear una landing de prueba
export function createTestLanding(
  id: number,
  numbers: string[],
  initialIndex: number = 0
): Landing {
  return {
    id,
    slug: `test-landing-${id}`,
    client_slug: "test-client",
    whatsapp_rr_index: initialIndex,
    config: {
      sections: [
        {
          type: "hero",
          data: {
            whatsappNumber: numbers,
            whatsappMessage: "Hola! Test message",
          },
        },
      ],
    },
  };
}

// Helper para crear tracking inicial
export function createTestTracking(
  landingId: number,
  numbers: string[]
): WhatsAppNumberTracking[] {
  return numbers.map((phone, index) => ({
    id: index + 1,
    landing_id: landingId,
    phone_number: phone,
    clicks: 0,
    last_served_at: null,
  }));
}

// Mock de Supabase Client
export function createMockSupabaseClient() {
  return {
    from(table: string) {
      if (table === "landings") {
        return {
          select: (columns: string) => ({
            eq: (field: string, value: any) => ({
              eq: (field2: string, value2: any) => ({
                maybeSingle: async () => {
                  // Buscar landing que coincida
                  const landing = mockLandings.find(
                    (l) => l.client_slug === value && l.slug === value2
                  );

                  if (!landing) {
                    return { data: null, error: null };
                  }

                  return { data: landing, error: null };
                },
              }),
            }),
          }),
          update: (data: Partial<Landing>) => ({
            eq: (field: string, value: any) => ({
              async single() {
                const landing = mockLandings.find((l) => l.id === value);

                if (!landing) {
                  return {
                    data: null,
                    error: new Error("Landing not found"),
                  };
                }

                // Actualizar landing
                Object.assign(landing, data);

                return { data: landing, error: null };
              },
            }),
          }),
        };
      }

      if (table === "landing_whatsapp_numbers") {
        return {
          select: (columns: string) => ({
            eq: (field: string, value: any) => ({
              async maybeSingle() {
                // Buscar por landing_id
                const results = mockWhatsAppTracking.filter(
                  (t) => t.landing_id === value
                );

                return {
                  data: results.length > 0 ? results : null,
                  error: null,
                };
              },
            }),
          }),
          update: (data: Partial<WhatsAppNumberTracking>) => ({
            eq: (field: string, value: any) => ({
              async single() {
                const tracking = mockWhatsAppTracking.find(
                  (t) => t.id === value
                );

                if (!tracking) {
                  return {
                    data: null,
                    error: new Error("Tracking not found"),
                  };
                }

                // Actualizar tracking
                Object.assign(tracking, data);

                return { data: tracking, error: null };
              },
            }),
          }),
          insert: (data: Omit<WhatsAppNumberTracking, "id">) => ({
            async single() {
              const newId =
                Math.max(...mockWhatsAppTracking.map((t) => t.id), 0) + 1;
              const newTracking = {
                ...data,
                id: newId,
              } as WhatsAppNumberTracking;

              mockWhatsAppTracking.push(newTracking);

              return { data: newTracking, error: null };
            },
          }),
        };
      }

      throw new Error(`Mock para tabla "${table}" no implementado`);
    },

    // Mock de la función RPC
    async rpc(functionName: string, params: any) {
      if (functionName === "increment_whatsapp_rr") {
        const { landing_id_param, numbers_count } = params;

        const landing = mockLandings.find((l) => l.id === landing_id_param);

        if (!landing) {
          return {
            data: null,
            error: new Error("Landing not found in RPC"),
          };
        }

        // Guardar índice actual (el que se va a usar)
        const currentIndex = landing.whatsapp_rr_index ?? 0;

        // Calcular siguiente índice
        const nextIndex = (currentIndex + 1) % numbers_count;

        // Actualizar landing
        landing.whatsapp_rr_index = nextIndex;

        // Retornar índice actual (antes del incremento)
        return { data: currentIndex, error: null };
      }

      throw new Error(
        `Mock para función RPC "${functionName}" no implementado`
      );
    },
  };
}
