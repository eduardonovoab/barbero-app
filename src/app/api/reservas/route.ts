import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { horaAMinutos, minutosAHora } from "@/lib/utils/horarios"
import {
  validarNombre,
  validarTelefono,
  validarFechaReserva,
} from "@/lib/utils/validaciones"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      barbero_id,
      servicio_id,
      cliente_nombre,
      cliente_telefono,
      fecha,
      hora_inicio,
      duracion_min,
    } = body

    // ── Campos requeridos ──────────────────────────────────────────────────
    if (!barbero_id || !servicio_id || !fecha || !hora_inicio || !duracion_min) {
      return NextResponse.json({ error: "Faltan campos requeridos." }, { status: 400 })
    }

    // ── RN-08: validar nombre ──────────────────────────────────────────────
    const errorNombre = validarNombre(cliente_nombre)
    if (errorNombre) {
      return NextResponse.json({ error: errorNombre }, { status: 400 })
    }

    // ── RN-07: validar teléfono ────────────────────────────────────────────
    const errorTelefono = validarTelefono(cliente_telefono)
    if (errorTelefono) {
      return NextResponse.json({ error: errorTelefono }, { status: 400 })
    }

    // ── RN-01 + RN-05 + RN-06: validar fecha y hora ───────────────────────
    const errorFecha = validarFechaReserva(fecha, hora_inicio)
    if (errorFecha) {
      return NextResponse.json({ error: errorFecha }, { status: 400 })
    }

    const supabase = await createClient()

    // ── RN-10: verificar que el servicio pertenece al barbero ──────────────
    const { data: servicio } = await supabase
      .from("servicios")
      .select("id, barbero_id, activo, duracion_min")
      .eq("id", servicio_id)
      .eq("barbero_id", barbero_id)
      .eq("activo", true)
      .single()

    if (!servicio) {
      return NextResponse.json({ error: "Servicio no válido." }, { status: 400 })
    }

    // ── Calcular hora fin ──────────────────────────────────────────────────
    const hora_fin = minutosAHora(horaAMinutos(hora_inicio) + duracion_min)

    // ── RN-04: verificar conflicto de horario ──────────────────────────────
    const { data: conflicto } = await supabase.rpc("hay_conflicto", {
      p_barbero_id: barbero_id,
      p_fecha: fecha,
      p_hora_inicio: hora_inicio,
      p_hora_fin: hora_fin,
    })

    if (conflicto) {
      return NextResponse.json(
        { error: "Este horario ya fue reservado. Por favor elige otro." },
        { status: 409 }
      )
    }

    // ── Crear la reserva ───────────────────────────────────────────────────
    const { data: reserva, error } = await supabase
      .from("reservas")
      .insert({
        barbero_id,
        servicio_id,
        cliente_nombre: cliente_nombre.trim(),
        cliente_telefono: cliente_telefono.replace(/\s+/g, ""),
        fecha,
        hora_inicio,
        hora_fin,
        estado: "pendiente",
      })
      .select()
      .single()

    if (error) {
      console.error("Error creando reserva:", error)
      return NextResponse.json({ error: "No se pudo crear la reserva." }, { status: 500 })
    }

    return NextResponse.json({ reserva }, { status: 201 })
  } catch (err) {
    console.error("Error en /api/reservas:", err)
    return NextResponse.json({ error: "Error interno del servidor." }, { status: 500 })
  }
}