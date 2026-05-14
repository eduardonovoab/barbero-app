import { createClient } from "@/lib/supabase/server"
import type { Servicio } from "@/lib/supabase/types"

export async function getServicios(barberoId: string): Promise<Servicio[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("servicios")
    .select("*")
    .eq("barbero_id", barberoId)
    .order("created_at", { ascending: true })

  if (error) throw error
  return data ?? []
}