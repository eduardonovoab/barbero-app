import { createClient } from "@/lib/supabase/server"
import type { Barbero, BarberoConServicios } from "@/lib/supabase/types"

export async function getBarberoBySlug(slug: string): Promise<BarberoConServicios | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("barberos")
    .select("*, servicios(*)")
    .eq("slug", slug)
    .eq("activo", true)
    .single()

  if (error || !data) return null

  return {
    ...data,
    servicios: data.servicios.filter((s: any) => s.activo),
  }
}

export async function getBarberoById(id: string): Promise<Barbero | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("barberos")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !data) return null
  return data
}

export async function getBarberoNavData(id: string) {
  const supabase = await createClient()

  const { data } = await supabase
    .from("barberos")
    .select("nombre, slug")
    .eq("id", id)
    .single()

  return data
}