import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { calcularSlotsDisponibles, proximosDiasDisponibles } from "@/lib/utils/horarios"
import { validarNombre, validarTelefono, validarFechaReserva } from "@/lib/utils/validaciones"
import type {
  BarberoConServicios,
  Servicio,
  Disponibilidad,
  Bloqueo,
  Reserva,
} from "@/lib/supabase/types"

export type Paso = "fecha" | "datos" | "confirmacion"

interface UseReservaProps {
  barbero: BarberoConServicios
  servicio: Servicio
}

export function useReserva({ barbero, servicio }: UseReservaProps) {
  const [paso, setPaso] = useState<Paso>("fecha")
  const [fechaSeleccionada, setFechaSeleccionada] = useState<string | null>(null)
  const [horaSeleccionada, setHoraSeleccionada] = useState<string | null>(null)
  const [slotsDisponibles, setSlotsDisponibles] = useState<string[]>([])
  const [diasDisponibles, setDiasDisponibles] = useState<string[]>([])
  const [cargandoSlots, setCargandoSlots] = useState(false)
  const [nombre, setNombre] = useState("")
  const [telefono, setTelefono] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reservaCreada, setReservaCreada] = useState<Reserva | null>(null)

  // Cargar días disponibles al montar
  useEffect(() => {
    async function cargarDisponibilidad() {
      const supabase = createClient()
      const { data } = await supabase
        .from("disponibilidad")
        .select("*")
        .eq("barbero_id", barbero.id)

      if (data) {
        const dias = proximosDiasDisponibles(data as Disponibilidad[], 30)
        setDiasDisponibles(dias)
      }
    }
    cargarDisponibilidad()
  }, [barbero.id])

  // Cargar slots al elegir fecha
  async function seleccionarFecha(fecha: string) {
    setFechaSeleccionada(fecha)
    setHoraSeleccionada(null)
    setCargandoSlots(true)

    const supabase = createClient()

    const [dispRes, bloqueosRes, reservasRes] = await Promise.all([
      supabase.from("disponibilidad").select("*").eq("barbero_id", barbero.id),
      supabase.from("bloqueos").select("*").eq("barbero_id", barbero.id).eq("fecha", fecha),
      supabase.from("reservas").select("*").eq("barbero_id", barbero.id).eq("fecha", fecha).neq("estado", "cancelada"),
    ])

    const slots = calcularSlotsDisponibles({
      fecha,
      duracionMin: servicio.duracion_min,
      disponibilidad: (dispRes.data ?? []) as Disponibilidad[],
      bloqueos: (bloqueosRes.data ?? []) as Bloqueo[],
      reservas: (reservasRes.data ?? []) as Reserva[],
    })

    setSlotsDisponibles(slots)
    setCargandoSlots(false)
  }

  // Confirmar reserva
  async function confirmar() {
    if (!fechaSeleccionada || !horaSeleccionada) return

    const errorNombre = validarNombre(nombre)
    if (errorNombre) { setError(errorNombre); return }

    const errorTelefono = validarTelefono(telefono)
    if (errorTelefono) { setError(errorTelefono); return }

    const errorFecha = validarFechaReserva(fechaSeleccionada, horaSeleccionada)
    if (errorFecha) { setError(errorFecha); return }

    setEnviando(true)
    setError(null)

    try {
      const res = await fetch("/api/reservas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          barbero_id: barbero.id,
          servicio_id: servicio.id,
          cliente_nombre: nombre.trim(),
          cliente_telefono: telefono.trim(),
          fecha: fechaSeleccionada,
          hora_inicio: horaSeleccionada,
          duracion_min: servicio.duracion_min,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? "Ocurrió un error. Intenta nuevamente.")
        return
      }

      setReservaCreada(data.reserva)
      setPaso("confirmacion")
    } catch {
      setError("Error de conexión. Intenta nuevamente.")
    } finally {
      setEnviando(false)
    }
  }

  return {
    // Estado
    paso,
    fechaSeleccionada,
    horaSeleccionada,
    slotsDisponibles,
    diasDisponibles,
    cargandoSlots,
    nombre,
    telefono,
    enviando,
    error,
    reservaCreada,
    // Acciones
    setPaso,
    setHoraSeleccionada,
    setNombre,
    setTelefono,
    seleccionarFecha,
    confirmar,
  }
}