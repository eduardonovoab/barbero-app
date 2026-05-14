import { Button } from "@/components/ui"
import { formatearFecha } from "@/lib/utils/horarios"
import type { Reserva, Servicio, BarberoConServicios } from "@/lib/supabase/types"

interface Props {
  reserva: Reserva
  servicio: Servicio
  barbero: BarberoConServicios
  onVolver: () => void
}

export default function PasoConfirmacion({ reserva, servicio, barbero, onVolver }: Props) {
  const telefonoBarbero = barbero.telefono?.replace(/\D/g, "") ?? ""

  const mensajeWhatsApp =
    "Hola! Confirmando mi turno con " +
    barbero.nombre +
    " el " +
    formatearFecha(reserva.fecha) +
    " a las " +
    reserva.hora_inicio.slice(0, 5) +
    " (" + servicio.nombre + ")"

  const whatsappUrl = telefonoBarbero
    ? "https://wa.me/" + telefonoBarbero + "?text=" + encodeURIComponent(mensajeWhatsApp)
    : "https://wa.me/?text=" + encodeURIComponent(mensajeWhatsApp)

  const detalles = [
    { label: "Barbero", valor: barbero.nombre },
    { label: "Servicio", valor: servicio.nombre },
    { label: "Fecha", valor: formatearFecha(reserva.fecha) },
    { label: "Hora", valor: reserva.hora_inicio.slice(0, 5) },
    { label: "Precio", valor: "$" + servicio.precio.toLocaleString("es-CL"), accent: true },
  ]

  return (
    <div className="confirmacion">
      <div className="check-icono">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M6 14l6 6 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <h2 className="conf-titulo">Turno reservado</h2>
      <p className="conf-sub">Te esperamos</p>

      <div className="conf-detalle">
        {detalles.map(d => (
          <div key={d.label} className="detalle-row">
            <span className="detalle-label">{d.label}</span>
            <span className={"detalle-valor" + (d.accent ? " accent" : "")}>{d.valor}</span>
          </div>
        ))}
      </div>

      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Avisar al barbero por WhatsApp
      </a>

      <Button variant="secondary" size="lg" fullWidth onClick={onVolver}>
        Volver al perfil
      </Button>

      <style>{`
        .confirmacion {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding-top: 48px;
        }

        .check-icono {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: var(--color-accent-dim);
          border: 1px solid var(--color-accent);
          color: var(--color-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .conf-titulo {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 6px;
        }

        .conf-sub {
          font-size: 14px;
          color: var(--color-muted);
          font-weight: 300;
          margin-bottom: 40px;
        }

        .conf-detalle {
          width: 100%;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 24px;
        }

        .detalle-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 20px;
          border-bottom: 1px solid var(--color-border);
        }
        .detalle-row:last-child { border-bottom: none; }

        .detalle-label {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .detalle-valor {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-text);
        }
        .detalle-valor.accent { color: var(--color-accent); }

        .btn-whatsapp {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px;
          background: #25d366;
          color: #fff;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: opacity 0.15s;
          font-family: var(--font-body);
          margin-bottom: 10px;
        }
        .btn-whatsapp:hover { opacity: 0.88; }
      `}</style>
    </div>
  )
}