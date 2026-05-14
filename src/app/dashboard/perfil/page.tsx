import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getBarberoById } from "@/lib/queries/barberos"
import EditarPerfil from "@/components/dashboard/EditarPerfil"

export default async function PerfilPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const barbero = await getBarberoById(user.id)
  if (!barbero) redirect("/login")

  return <EditarPerfil barbero={barbero} />
}