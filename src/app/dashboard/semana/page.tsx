import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { getReservasSemana } from "@/lib/queries/reservas"
import VistaSemanal from "@/components/dashboard/VistaSemanal"

export default async function SemanaPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const hoy = new Date()
  const diaSemana = hoy.getDay()
  const diffLunes = diaSemana === 0 ? -6 : 1 - diaSemana
  const lunes = new Date(hoy)
  lunes.setDate(hoy.getDate() + diffLunes)
  const domingo = new Date(lunes)
  domingo.setDate(lunes.getDate() + 6)

  const fechaInicio = lunes.toISOString().split("T")[0]
  const fechaFin = domingo.toISOString().split("T")[0]

  const reservas = await getReservasSemana(user.id, fechaInicio, fechaFin)

  return (
    <VistaSemanal
      reservas={reservas}
      fechaInicio={fechaInicio}
      fechaFin={fechaFin}
    />
  )
}