import { createClient } from "@/lib/supabase/server"
import type { Disponibilidad, Bloqueo } from "@/lib/supabase/types"

export async function getDisponibilidad(barberoId: string): Promise<Disponibilidad[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("disponibilidad")
    .select("*")
    .eq("barbero_id", barberoId)
    .order("dia_semana", { ascending: true })

  if (error) throw error
  return data ?? []
}

export async function getBloqueos(barberoId: string): Promise<Bloqueo[]> {
  const supabase = await createClient()
  const hoy = new Date().toISOString().split("T")[0]

  const { data, error } = await supabase
    .from("bloqueos")
    .select("*")
    .eq("barbero_id", barberoId)
    .gte("fecha", hoy)
    .order("fecha", { ascending: true })

  if (error) throw error
  return data ?? []
}