"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { ReservaConServicio } from "@/lib/supabase/types"
import { formatearFecha } from "@/lib/utils/horarios"
import { Button, Card, Badge } from "@/components/ui"

interface Props {
  reservas: ReservaConServicio[]
  fecha: string
}

const ESTADO_BADGE: Record<string, "success" | "warning" | "muted"> = {
  confirmada: "success",
  pendiente: "warning",
  cancelada: "muted",
}

const ESTADO_LABEL: Record<string, string> = {
  confirmada: "Confirmada",
  pendiente: "Pendiente",
  cancelada: "Cancelada",
}

export default function AgendaHoy({ reservas: inicial, fecha }: Props) {
  const [reservas, setReservas] = useState(inicial)
  const [cargando, setCargando] = useState<string | null>(null)

  async function cambiarEstado(id: string, estado: "confirmada" | "cancelada") {
    setCargando(id)
    const supabase = createClient()
    await supabase.from("reservas").update({ estado }).eq("id", id)
    setReservas(prev => prev.map(r => r.id === id ? { ...r, estado } : r))
    setCargando(null)
  }

  const activas = reservas.filter(r => r.estado !== "cancelada")
  const totalDia = activas.reduce((sum, r) => sum + (r.servicios?.precio ?? 0), 0)

  return (
    <div>
      <div className="agenda-header">
        <div>
          <h1 className="agenda-titulo">Agenda de hoy</h1>
          <p className="agenda-fecha">{formatearFecha(fecha)}</p>
        </div>
        {activas.length > 0 && (
          <div className="agenda-resumen">
            <span className="resumen-num">{activas.length}</span>
            <span className="resumen-label">turnos</span>
            <span className="resumen-divider" />
            <span className="resumen-total">{"$" + totalDia.toLocaleString("es-CL")}</span>
          </div>
        )}
      </div>

      {reservas.length === 0 ? (
        <div className="estado-vacio">
          <p className="vacio-titulo">Sin turnos por hoy</p>
          <p className="vacio-sub">Comparte tu link para que tus clientes reserven</p>
        </div>
      ) : (
        <div className="reservas-lista">
          {reservas.map(reserva => (
            <Card key={reserva.id}>
              <div className="reserva-layout">
                <div className="reserva-hora">
                  <span className="hora-inicio">{reserva.hora_inicio.slice(0, 5)}</span>
                  <span className="hora-fin">{reserva.hora_fin.slice(0, 5)}</span>
                </div>

                <div className="reserva-info">
                  <span className="reserva-cliente">{reserva.cliente_nombre}</span>
                  <span className="reserva-servicio">{reserva.servicios?.nombre}</span>
                  <span className="reserva-telefono">{reserva.cliente_telefono}</span>
                </div>

                <div className="reserva-derecha">
                  <Badge variant={ESTADO_BADGE[reserva.estado] ?? "muted"}>
                    {ESTADO_LABEL[reserva.estado]}
                  </Badge>
                  <span className="reserva-precio">
                    {"$" + reserva.servicios?.precio?.toLocaleString("es-CL")}
                  </span>

                  {reserva.estado === "pendiente" && (
                    <div className="reserva-acciones">
                      <Button
                        variant="primary"
                        size="sm"
                        loading={cargando === reserva.id}
                        onClick={() => cambiarEstado(reserva.id, "confirmada")}
                      >
                        Confirmar
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        disabled={cargando === reserva.id}
                        onClick={() => cambiarEstado(reserva.id, "cancelada")}
                      >
                        Cancelar
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <style>{`
        .agenda-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 28px;
        }

        .agenda-titulo {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 4px;
        }

        .agenda-fecha {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .agenda-resumen {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          padding: 10px 16px;
          flex-shrink: 0;
        }

        .resumen-num {
          font-family: var(--font-display);
          font-size: 22px;
          color: var(--color-text);
          line-height: 1;
        }

        .resumen-label {
          font-size: 12px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .resumen-divider {
          width: 1px;
          height: 20px;
          background: var(--color-border);
        }

        .resumen-total {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-accent);
        }

        .estado-vacio {
          text-align: center;
          padding: 60px 0;
        }

        .vacio-titulo {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 400;
          color: var(--color-muted);
          margin-bottom: 8px;
        }

        .vacio-sub {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
          opacity: 0.6;
        }

        .reservas-lista {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .reserva-layout {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .reserva-hora {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          min-width: 44px;
          padding-top: 2px;
        }

        .hora-inicio {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-text);
        }

        .hora-fin {
          font-size: 11px;
          color: var(--color-muted);
        }

        .reserva-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .reserva-cliente {
          font-size: 15px;
          font-weight: 500;
          color: var(--color-text);
        }

        .reserva-servicio {
          font-size: 12px;
          color: var(--color-muted);
        }

        .reserva-telefono {
          font-size: 12px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .reserva-derecha {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 6px;
        }

        .reserva-precio {
          font-size: 13px;
          font-weight: 500;
          color: var(--color-accent);
        }

        .reserva-acciones {
          display: flex;
          gap: 6px;
          margin-top: 4px;
        }
      `}</style>
    </div>
  )
}