import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getDisponibilidad } from "@/lib/queries/disponibilidad"
import GestionDisponibilidad from "@/components/dashboard/GestionDisponibilidad"

export default async function DisponibilidadPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const disponibilidad = await getDisponibilidad(user.id)

  return <GestionDisponibilidad disponibilidad={disponibilidad} barberoId={user.id} />
}