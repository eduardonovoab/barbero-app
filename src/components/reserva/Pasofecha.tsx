import { Button } from "@/components/ui"

interface Props {
  diasDisponibles: string[]
  fechaSeleccionada: string | null
  horaSeleccionada: string | null
  slotsDisponibles: string[]
  cargandoSlots: boolean
  onFechaClick: (fecha: string) => void
  onHoraClick: (hora: string) => void
  onContinuar: () => void
  onVolver: () => void
}

const DIAS_CORTO = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

export default function PasoFecha({
  diasDisponibles,
  fechaSeleccionada,
  horaSeleccionada,
  slotsDisponibles,
  cargandoSlots,
  onFechaClick,
  onHoraClick,
  onContinuar,
  onVolver,
}: Props) {
  return (
    <>
      <button className="btn-volver" onClick={onVolver}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Volver
      </button>

      <p className="seccion-titulo">Elige un día</p>

      <div className="dias-grid">
        {diasDisponibles.length === 0 ? (
          <p className="estado-msg">Cargando disponibilidad...</p>
        ) : (
          diasDisponibles.map((fecha) => {
            const d = new Date(fecha + "T12:00:00")
            return (
              <button
                key={fecha}
                className={"dia-btn" + (fechaSeleccionada === fecha ? " activo" : "")}
                onClick={() => onFechaClick(fecha)}
              >
                <span className="dia-nombre">{DIAS_CORTO[d.getDay()]}</span>
                <span className="dia-numero">{d.getDate()}</span>
              </button>
            )
          })
        )}
      </div>

      {fechaSeleccionada && (
        <>
          <p className="seccion-titulo">Elige un horario</p>

          {cargandoSlots ? (
            <p className="estado-msg">Buscando horarios...</p>
          ) : slotsDisponibles.length === 0 ? (
            <p className="estado-msg">No hay horarios disponibles para este día.</p>
          ) : (
            <div className="slots-grid">
              {slotsDisponibles.map((slot) => (
                <button
                  key={slot}
                  className={"slot-btn" + (horaSeleccionada === slot ? " activo" : "")}
                  onClick={() => onHoraClick(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {horaSeleccionada && (
        <Button variant="primary" size="lg" fullWidth onClick={onContinuar}>
          Continuar
        </Button>
      )}

      <style>{`
        .seccion-titulo {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-muted);
          margin-bottom: 12px;
          margin-top: 24px;
        }

        .dias-grid {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
        }
        .dias-grid::-webkit-scrollbar { display: none; }

        .dia-btn {
          flex-shrink: 0;
          width: 52px;
          height: 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
        }
        .dia-btn:hover { border-color: var(--color-accent); }
        .dia-btn.activo {
          border-color: var(--color-accent);
          background: var(--color-accent-dim);
        }

        .dia-nombre {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.05em;
          color: var(--color-muted);
          text-transform: uppercase;
        }
        .dia-btn.activo .dia-nombre { color: var(--color-accent); }

        .dia-numero {
          font-family: var(--font-display);
          font-size: 20px;
          color: var(--color-text);
          line-height: 1;
        }

        .slots-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }

        .slot-btn {
          padding: 10px 0;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          color: var(--color-text);
          cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
        }
        .slot-btn:hover { border-color: var(--color-accent); }
        .slot-btn.activo {
          border-color: var(--color-accent);
          background: var(--color-accent-dim);
          color: var(--color-accent);
        }

        .estado-msg {
          font-size: 13px;
          color: var(--color-muted);
          padding: 16px 0;
          font-weight: 300;
        }

        .btn-volver {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: var(--color-muted);
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px 0;
          margin-bottom: 8px;
          transition: color 0.15s;
        }
        .btn-volver:hover { color: var(--color-text); }
      `}</style>
    </>
  )
}