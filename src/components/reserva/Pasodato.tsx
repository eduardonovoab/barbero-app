import { Button, Input } from "@/components/ui"
import { formatearFecha } from "@/lib/utils/horarios"

interface Props {
  servicio: { nombre: string }
  fecha: string
  hora: string
  nombre: string
  telefono: string
  error: string | null
  enviando: boolean
  onNombreChange: (v: string) => void
  onTelefonoChange: (v: string) => void
  onConfirmar: () => void
  onVolver: () => void
}

export default function PasoDatos({
  servicio,
  fecha,
  hora,
  nombre,
  telefono,
  error,
  enviando,
  onNombreChange,
  onTelefonoChange,
  onConfirmar,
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

      <div className="paso-header">
        <h2 className="paso-titulo">Tus datos</h2>
        <p className="paso-sub">
          {servicio.nombre + " · " + formatearFecha(fecha) + " · " + hora}
        </p>
      </div>

      <div className="form-stack">
        <Input
          label="Nombre"
          type="text"
          placeholder="Tu nombre completo"
          value={nombre}
          onChange={e => onNombreChange(e.target.value)}
          autoFocus
        />
        <Input
          label="Teléfono"
          type="tel"
          placeholder="+56 9 1234 5678"
          value={telefono}
          onChange={e => onTelefonoChange(e.target.value)}
          hint="Ej: +56912345678"
        />

        {error && <p className="form-error">{error}</p>}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={onConfirmar}
          loading={enviando}
          disabled={!nombre.trim() || !telefono.trim()}
        >
          Confirmar reserva
        </Button>
      </div>

      <style>{`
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

        .paso-header {
          margin-bottom: 28px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--color-border);
        }

        .paso-titulo {
          font-family: var(--font-display);
          font-size: 24px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 4px;
        }

        .paso-sub {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .form-stack { display: flex; flex-direction: column; gap: 16px; }

        .form-error { font-size: 13px; color: #e07070; }
      `}</style>
    </>
  )
}