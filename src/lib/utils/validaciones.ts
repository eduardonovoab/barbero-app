// ── Teléfono ──────────────────────────────────────────────────────────────────
// RN-07: formato chileno válido
export function validarTelefono(telefono: string): string | null {
  const limpio = telefono.replace(/\s+/g, "")
  const regex = /^(\+?56)?9\d{8}$/
  if (!limpio) return "El teléfono es requerido."
  if (!regex.test(limpio)) return "Ingresa un teléfono chileno válido. Ej: +56912345678"
  return null
}

// ── Nombre ────────────────────────────────────────────────────────────────────
// RN-08: solo letras, entre 3 y 60 caracteres
export function validarNombre(nombre: string): string | null {
  if (!nombre.trim()) return "El nombre es requerido."
  if (nombre.trim().length < 3) return "El nombre debe tener al menos 3 caracteres."
  if (nombre.trim().length > 60) return "El nombre es demasiado largo."
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(nombre.trim()))
    return "El nombre solo puede contener letras."
  return null
}

// ── Email ─────────────────────────────────────────────────────────────────────
export function validarEmail(email: string): string | null {
  if (!email.trim()) return "El email es requerido."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Ingresa un email válido."
  return null
}

// ── Contraseña ────────────────────────────────────────────────────────────────
// RN-14: mínimo 8 chars, una mayúscula, un número
export function validarPassword(password: string): string | null {
  if (!password) return "La contraseña es requerida."
  if (password.length < 8) return "La contraseña debe tener al menos 8 caracteres."
  if (!/[A-Z]/.test(password)) return "Debe incluir al menos una mayúscula."
  if (!/[0-9]/.test(password)) return "Debe incluir al menos un número."
  return null
}

// ── Fecha de reserva ──────────────────────────────────────────────────────────
// RN-01: no en el pasado
// RN-05: máximo 60 días de anticipación
// RN-06: mínimo 1 hora de anticipación
export function validarFechaReserva(fecha: string, horaInicio: string): string | null {
  const ahora = new Date()
  const fechaHoraReserva = new Date(fecha + "T" + horaInicio + ":00")

  if (isNaN(fechaHoraReserva.getTime())) return "Fecha u hora inválida."

  // RN-06: anticipación mínima de 60 minutos
  const anticipacionMinima = 60 * 60 * 1000
  if (fechaHoraReserva.getTime() < ahora.getTime() + anticipacionMinima)
    return "Debes reservar con al menos 1 hora de anticipación."

  // RN-05: anticipación máxima de 60 días
  const maxFuturo = new Date()
  maxFuturo.setDate(maxFuturo.getDate() + 60)
  if (fechaHoraReserva > maxFuturo)
    return "No puedes reservar con más de 60 días de anticipación."

  return null
}

// ── Servicio ──────────────────────────────────────────────────────────────────
export function validarServicio(nombre: string, duracion: number, precio: number): string | null {
  if (!nombre.trim()) return "El nombre del servicio es requerido."
  if (nombre.trim().length > 50) return "El nombre es demasiado largo."
  if (duracion < 5 || duracion > 240) return "La duración debe estar entre 5 y 240 minutos."
  if (precio < 0 || precio > 1000000) return "El precio ingresado no es válido."
  return null
}

// ── Disponibilidad ────────────────────────────────────────────────────────────
// RN-12: mínimo 30 minutos entre inicio y fin
export function validarDisponibilidad(horaInicio: string, horaFin: string): string | null {
  const inicio = horaInicio.split(":").map(Number)
  const fin = horaFin.split(":").map(Number)
  const inicioMin = inicio[0] * 60 + inicio[1]
  const finMin = fin[0] * 60 + fin[1]

  if (finMin <= inicioMin) return "La hora de fin debe ser mayor a la de inicio."
  if (finMin - inicioMin < 30) return "El horario debe tener al menos 30 minutos de duración."
  return null
}

// ── Bloqueo ───────────────────────────────────────────────────────────────────
// RN-13: no bloquear en el pasado
export function validarBloqueo(
  fecha: string,
  horaInicio: string | null,
  horaFin: string | null
): string | null {
  const hoy = new Date().toISOString().split("T")[0]
  if (fecha < hoy) return "No puedes bloquear una fecha que ya pasó."

  if (horaInicio && horaFin) {
    const inicioMin = horaInicio.split(":").map(Number)
    const finMin = horaFin.split(":").map(Number)
    const inicio = inicioMin[0] * 60 + inicioMin[1]
    const fin = finMin[0] * 60 + finMin[1]
    if (fin <= inicio) return "La hora de fin debe ser mayor a la de inicio."
  }

  return null
}