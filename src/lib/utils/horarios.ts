import { format } from "date-fns"
import type { Disponibilidad, Bloqueo, Reserva } from "@/lib/supabase/types"

// ── Conversión de horas ───────────────────────────────────────────────────────

export function horaAMinutos(hora: string): number {
  const [h, m] = hora.split(":").map(Number)
  return h * 60 + m
}

export function minutosAHora(minutos: number): string {
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0")
}

// ── Generación de slots ───────────────────────────────────────────────────────

export function generarSlots(
  disponibilidad: Disponibilidad,
  duracionMin: number
): string[] {
  const slots: string[] = []
  const inicio = horaAMinutos(disponibilidad.hora_inicio)
  const fin = horaAMinutos(disponibilidad.hora_fin)

  for (let actual = inicio; actual + duracionMin <= fin; actual += duracionMin) {
    slots.push(minutosAHora(actual))
  }

  return slots
}

// ── Verificaciones ────────────────────────────────────────────────────────────

function slotChocaConReserva(
  slotInicio: string,
  slotFin: string,
  reservas: Reserva[]
): boolean {
  const inicioMin = horaAMinutos(slotInicio)
  const finMin = horaAMinutos(slotFin)

  return reservas.some(r => {
    if (r.estado === "cancelada") return false
    const rInicioMin = horaAMinutos(r.hora_inicio)
    const rFinMin = horaAMinutos(r.hora_fin)
    return inicioMin < rFinMin && finMin > rInicioMin
  })
}

function slotEstaBloqueado(
  fecha: string,
  slotInicio: string,
  slotFin: string,
  bloqueos: Bloqueo[]
): boolean {
  return bloqueos.some(b => {
    if (b.fecha !== fecha) return false
    if (!b.hora_inicio || !b.hora_fin) return true

    const bInicioMin = horaAMinutos(b.hora_inicio)
    const bFinMin = horaAMinutos(b.hora_fin)
    const sInicioMin = horaAMinutos(slotInicio)
    const sFinMin = horaAMinutos(slotFin)

    return sInicioMin < bFinMin && sFinMin > bInicioMin
  })
}

// RN-01 + RN-06: filtra slots que ya pasaron o están dentro de la próxima hora
function slotEstaEnElPasado(fecha: string, slotInicio: string): boolean {
  const ahora = new Date()
  const slotFecha = new Date(fecha + "T" + slotInicio + ":00")

  // Anticipación mínima de 60 minutos (RN-06)
  const anticipacionMinima = 60 * 60 * 1000
  return slotFecha.getTime() < ahora.getTime() + anticipacionMinima
}

// ── Función principal ─────────────────────────────────────────────────────────

export function calcularSlotsDisponibles({
  fecha,
  duracionMin,
  disponibilidad,
  bloqueos,
  reservas,
}: {
  fecha: string
  duracionMin: number
  disponibilidad: Disponibilidad[]
  bloqueos: Bloqueo[]
  reservas: Reserva[]
}): string[] {
  const diaSemana = new Date(fecha + "T12:00:00").getDay()
  const diaLaboral = disponibilidad.find(d => d.dia_semana === diaSemana)
  if (!diaLaboral) return []

  const todosLosSlots = generarSlots(diaLaboral, duracionMin)

  return todosLosSlots.filter(slot => {
    const slotFin = minutosAHora(horaAMinutos(slot) + duracionMin)

    const esPasado = slotEstaEnElPasado(fecha, slot)
    const ocupado = slotChocaConReserva(slot, slotFin, reservas)
    const bloqueado = slotEstaBloqueado(fecha, slot, slotFin, bloqueos)

    return !esPasado && !ocupado && !bloqueado
  })
}

// ── Formateo ──────────────────────────────────────────────────────────────────

export function formatearFecha(fecha: string): string {
  const dias = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"]
  const meses = ["enero","febrero","marzo","abril","mayo","junio",
                 "julio","agosto","septiembre","octubre","noviembre","diciembre"]
  const d = new Date(fecha + "T12:00:00")
  return dias[d.getDay()] + " " + d.getDate() + " de " + meses[d.getMonth()]
}

export function proximosDiasDisponibles(
  disponibilidad: Disponibilidad[],
  cantDias: number = 14
): string[] {
  const diasConDisponibilidad = disponibilidad.map(d => d.dia_semana)
  const resultado: string[] = []
  const hoy = new Date()

  for (let i = 0; resultado.length < cantDias; i++) {
    const fecha = new Date(hoy)
    fecha.setDate(hoy.getDate() + i)
    const diaSemana = fecha.getDay()

    if (diasConDisponibilidad.includes(diaSemana)) {
      resultado.push(format(fecha, "yyyy-MM-dd"))
    }

    if (i > 60) break
  }

  return resultado
}