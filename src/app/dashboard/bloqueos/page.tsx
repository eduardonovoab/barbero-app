import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getBloqueos } from "@/lib/queries/disponibilidad"
import GestionBloqueos from "@/components/dashboard/GestionBloqueos"

export default async function BloqueosPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const bloqueos = await getBloqueos(user.id)

  return <GestionBloqueos bloqueos={bloqueos} barberoId={user.id} />
}