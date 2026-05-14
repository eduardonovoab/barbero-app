import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getReservasHoy } from "@/lib/queries/reservas"
import AgendaHoy from "@/components/dashboard/AgendaHoy"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const hoy = new Date().toISOString().split("T")[0]
  const reservas = await getReservasHoy(user.id)

  return <AgendaHoy reservas={reservas} fecha={hoy} />
}