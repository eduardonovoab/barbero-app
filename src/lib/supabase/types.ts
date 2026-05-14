export type Barbero = {
  id: string
  nombre: string
  telefono: string | null
  instagram: string | null
  foto_url: string | null
  slug: string
  activo: boolean
  created_at: string
}

export type Servicio = {
  id: string
  barbero_id: string
  nombre: string
  duracion_min: number
  precio: number
  activo: boolean
  created_at: string
}

export type Disponibilidad = {
  id: string
  barbero_id: string
  dia_semana: number // 0=Dom, 1=Lun, ..., 6=Sáb
  hora_inicio: string // "09:00"
  hora_fin: string    // "19:00"
  created_at: string
}

export type Bloqueo = {
  id: string
  barbero_id: string
  fecha: string       // "2024-03-15"
  hora_inicio: string | null
  hora_fin: string | null
  motivo: string | null
  created_at: string
}

export type Reserva = {
  id: string
  barbero_id: string
  servicio_id: string
  cliente_nombre: string
  cliente_telefono: string
  fecha: string
  hora_inicio: string
  hora_fin: string
  estado: "pendiente" | "confirmada" | "cancelada"
  created_at: string
}

// Tipos extendidos con relaciones (para joins)
export type ReservaConServicio = Reserva & {
  servicios: Pick<Servicio, "nombre" | "precio" | "duracion_min">
}

export type BarberoConServicios = Barbero & {
  servicios: Servicio[]
}