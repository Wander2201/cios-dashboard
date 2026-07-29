// lib/supabaseClient.js
//
// Cliente de Supabase para el navegador (usa la anon key — solo permisos de lectura pública
// según las políticas RLS que definas). Para escribir snapshots de métricas desde el servidor
// (cron jobs, route handlers), usar SUPABASE_SERVICE_ROLE_KEY en un cliente aparte del lado
// del servidor, nunca expuesto al navegador.

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export function getSupabaseServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
