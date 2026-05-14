"use client"

import { useState } from "react"
import type { ReservaConServicio } from "@/lib/supabase/types"

interface Props {
  reservas: ReservaConServicio[]
  fechaInicio: string
  fechaFin: string
}

const DIAS_CORTO = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const DIAS_ORDEN = [1, 2, 3, 4, 5, 6, 0] // Lunes primero

export default function VistaSemanal({ reservas, fechaInicio, fechaFin }: Props) {
  const [diaSeleccionado, setDiaSeleccionado] = useState<string | null>(null)

  // Generar los 7 días de la semana
  const dias: { fecha: string; label: string; num: number }[] = []
  const inicio = new Date(fechaInicio + "T12:00:00")
  for (let i = 0; i < 7; i++) {
    const d = new Date(inicio)
    d.setDate(inicio.getDate() + i)
    dias.push({
      fecha: d.toISOString().split("T")[0],
      label: DIAS_CORTO[d.getDay()],
      num: d.getDate(),
    })
  }

  // Agrupar reservas por fecha
  const porFecha: Record<string, ReservaConServicio[]> = {}
  reservas.forEach(r => {
    if (!porFecha[r.fecha]) porFecha[r.fecha] = []
    porFecha[r.fecha].push(r)
  })

  const hoy = new Date().toISOString().split("T")[0]
  const reservasFiltradas = diaSeleccionado
    ? (porFecha[diaSeleccionado] ?? [])
    : reservas

  const totalSemana = reservas.reduce((sum, r) => sum + (r.servicios?.precio ?? 0), 0)

  return (
    <div>
      <div className="semana-header">
        <div>
          <h1 className="seccion-titulo">Esta semana</h1>
          <p className="seccion-sub">{fechaInicio} — {fechaFin}</p>
        </div>
        {reservas.length > 0 && (
          <div className="semana-resumen">
            <span className="resumen-num">{reservas.length}</span>
            <span className="resumen-label">turnos</span>
            <span className="resumen-sep" />
            <span className="resumen-total">${totalSemana.toLocaleString("es-CL")}</span>
          </div>
        )}
      </div>

      {/* Selector de días */}
      <div className="dias-row">
        <button
          className={"dia-pill" + (!diaSeleccionado ? " activo" : "")}
          onClick={() => setDiaSeleccionado(null)}
        >
          Todos
        </button>
        {dias.map(d => {
          const tieneReservas = (porFecha[d.fecha]?.length ?? 0) > 0
          const esHoy = d.fecha === hoy
          return (
            <button
              key={d.fecha}
              className={
                "dia-pill" +
                (diaSeleccionado === d.fecha ? " activo" : "") +
                (esHoy ? " hoy" : "")
              }
              onClick={() => setDiaSeleccionado(
                diaSeleccionado === d.fecha ? null : d.fecha
              )}
            >
              <span className="dia-pill-label">{d.label}</span>
              <span className="dia-pill-num">{d.num}</span>
              {tieneReservas && <span className="dia-dot" />}
            </button>
          )
        })}
      </div>

      {/* Lista de reservas */}
      {reservasFiltradas.length === 0 ? (
        <div className="sin-reservas">
          <p className="sin-titulo">Sin turnos</p>
          <p className="sin-sub">
            {diaSeleccionado ? "No hay turnos este día" : "No hay turnos esta semana"}
          </p>
        </div>
      ) : (
        <div className="reservas-lista">
          {reservasFiltradas.map(r => (
            <div key={r.id} className="reserva-card">
              <div className="reserva-fecha-col">
                <span className="reserva-dia">
                  {DIAS_CORTO[new Date(r.fecha + "T12:00:00").getDay()]}
                </span>
                <span className="reserva-dnum">
                  {new Date(r.fecha + "T12:00:00").getDate()}
                </span>
              </div>
              <div className="reserva-hora-col">
                <span className="hora-inicio">{r.hora_inicio.slice(0, 5)}</span>
                <span className="hora-fin">{r.hora_fin.slice(0, 5)}</span>
              </div>
              <div className="reserva-info">
                <span className="reserva-cliente">{r.cliente_nombre}</span>
                <span className="reserva-servicio">{r.servicios?.nombre}</span>
              </div>
              <div className="reserva-precio">
                ${r.servicios?.precio?.toLocaleString("es-CL")}
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .semana-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }

        .seccion-titulo {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 4px;
        }

        .seccion-sub {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .semana-resumen {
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

        .resumen-sep {
          width: 1px;
          height: 20px;
          background: var(--color-border);
        }

        .resumen-total {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-accent);
        }

        .dias-row {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          padding-bottom: 4px;
          margin-bottom: 20px;
          scrollbar-width: none;
        }
        .dias-row::-webkit-scrollbar { display: none; }

        .dia-pill {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 8px 12px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          cursor: pointer;
          font-family: var(--font-body);
          transition: border-color 0.15s, background 0.15s;
          position: relative;
          min-width: 52px;
        }
        .dia-pill:hover { border-color: var(--color-muted); }
        .dia-pill.activo {
          border-color: var(--color-accent);
          background: var(--color-accent-dim);
        }
        .dia-pill.hoy {
          border-color: rgba(201,169,110,0.4);
        }

        .dia-pill-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-muted);
        }
        .dia-pill.activo .dia-pill-label { color: var(--color-accent); }

        .dia-pill-num {
          font-family: var(--font-display);
          font-size: 18px;
          color: var(--color-text);
          line-height: 1;
        }

        .dia-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--color-accent);
          position: absolute;
          bottom: 6px;
          left: 50%;
          transform: translateX(-50%);
        }

        .sin-reservas {
          text-align: center;
          padding: 60px 0;
        }

        .sin-titulo {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 400;
          color: var(--color-muted);
          margin-bottom: 6px;
        }

        .sin-sub {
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

        .reserva-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          padding: 14px 16px;
        }

        .reserva-fecha-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 32px;
        }

        .reserva-dia {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-muted);
        }

        .reserva-dnum {
          font-family: var(--font-display);
          font-size: 20px;
          color: var(--color-text);
          line-height: 1;
        }

        .reserva-hora-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          min-width: 44px;
          border-left: 1px solid var(--color-border);
          padding-left: 16px;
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
          font-size: 14px;
          font-weight: 500;
          color: var(--color-text);
        }

        .reserva-servicio {
          font-size: 12px;
          color: var(--color-muted);
        }

        .reserva-precio {
          font-size: 13px;
          font-weight: 500;
          color: var(--color-accent);
          white-space: nowrap;
        }
      `}</style>
    </div>
  )
}