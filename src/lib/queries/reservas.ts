import { createClient } from "@/lib/supabase/server"
import type { ReservaConServicio } from "@/lib/supabase/types"

export async function getReservasHoy(barberoId: string): Promise<ReservaConServicio[]> {
  const supabase = await createClient()
  const hoy = new Date().toISOString().split("T")[0]

  const { data, error } = await supabase
    .from("reservas")
    .select("*, servicios(nombre, precio)")
    .eq("barbero_id", barberoId)
    .eq("fecha", hoy)
    .order("hora_inicio", { ascending: true })

  if (error) throw error
  return (data ?? []) as ReservaConServicio[]
}

export async function getReservasSemana(
  barberoId: string,
  fechaInicio: string,
  fechaFin: string
): Promise<ReservaConServicio[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("reservas")
    .select("*, servicios(nombre, precio)")
    .eq("barbero_id", barberoId)
    .gte("fecha", fechaInicio)
    .lte("fecha", fechaFin)
    .neq("estado", "cancelada")
    .order("hora_inicio", { ascending: true })

  if (error) throw error
  return (data ?? []) as ReservaConServicio[]
}