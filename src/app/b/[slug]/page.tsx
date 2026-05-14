import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getBarberoBySlug } from "@/lib/queries/barberos"
import PerfilCliente from "@/components/reserva/PerfilCliente"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const barbero = await getBarberoBySlug(slug)
  return {
    title: barbero ? "Reservar con " + barbero.nombre : "Barbero no encontrado",
  }
}

export default async function PerfilPage({ params }: Props) {
  const { slug } = await params
  const barbero = await getBarberoBySlug(slug)
  if (!barbero) notFound()
  return <PerfilCliente barbero={barbero} />
}