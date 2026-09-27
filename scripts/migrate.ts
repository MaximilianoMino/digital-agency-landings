import { createClient } from "@supabase/supabase-js";
import { config as landingConfig } from "../src/config/democlient/agus";
import dotenv from "dotenv";
import yargs from "yargs/yargs";
import { hideBin } from "yargs/helpers";

// --- CONFIGURACIÓN ---

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.PUBLIC_SUPABASE_SERVICE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// 1. Definir y leer argumentos
const argv = yargs(hideBin(process.argv))
  .option("mode", {
    alias: "m",
    description: "Operation mode: insert, update, or upsert",
    type: "string",
    choices: ["insert", "update", "upsert"], // Limitar a modos válidos
    demandOption: true,
  })
  .option("slug", {
    alias: "s",
    description: "The target slug for the operation",
    type: "string",
    demandOption: true,
  })
  .help().argv as { mode: "insert" | "update" | "upsert"; slug: string };

const { mode, slug: SLUG } = argv; // El SLUG ahora viene del argumento
const USER_ID = "c7645a63-6a8d-4d1b-884e-810035cd2c9d";
const CLIENT_SLUG = "grupo-azar";

async function executeOperation() {
  console.log(`Starting operation: ${mode.toUpperCase()} on slug: ${SLUG}...`);

  const dataPayload = {
    user_id: USER_ID,
    slug: SLUG,
    client_slug: CLIENT_SLUG,
    config: landingConfig,
  };

  let query = supabase.from("landings");
  let result;

  switch (mode) {
    case "insert":
      // FALLA si el slug ya existe. ¡Fuerza la creación!
      result = await query.insert(dataPayload).select("*").single();
      break;

    case "update":
      // FALLA si el slug NO existe. ¡Fuerza la actualización!
      result = await query
        .update(dataPayload)
        .eq("slug", SLUG)
        .select("*")
        .single();
      if (!result.data) {
        throw new Error(
          `UPDATE failed: Landing with slug '${SLUG}' not found.`,
        );
      }
      break;

    case "upsert":
      // Modo seguro (inserta o actualiza), pero el menos restrictivo.
      result = await query
        .upsert(dataPayload, { onConflict: "slug" })
        .select("*")
        .single();
      break;
  }

  // Manejo de la respuesta
  if (result.error) {
    console.error(`Operation ${mode.toUpperCase()} failed:`, result.error);
  } else {
    console.log(`Operation ${mode.toUpperCase()} successful for slug: ${SLUG}`);
    console.log("Result:", result.data);
  }
}

executeOperation();
