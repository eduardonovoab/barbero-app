import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getServicios } from "@/lib/queries/servicios"
import GestionServicios from "@/components/dashboard/GestionServicios"

export default async function ServiciosPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const servicios = await getServicios(user.id)

  return <GestionServicios servicios={servicios} barberoId={user.id} />
}