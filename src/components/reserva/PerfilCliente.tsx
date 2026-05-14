"use client"

import { useState } from "react"
import type { BarberoConServicios, Servicio } from "@/lib/supabase/types"
import FlujoReserva from "./FlujoReserva"

interface Props {
  barbero: BarberoConServicios
}

export default function PerfilCliente({ barbero }: Props) {
  const [servicioSeleccionado, setServicioSeleccionado] = useState<Servicio | null>(null)

  if (servicioSeleccionado) {
    return (
      <FlujoReserva
        barbero={barbero}
        servicio={servicioSeleccionado}
        onVolver={() => setServicioSeleccionado(null)}
      />
    )
  }

  return (
    <div className="perfil-wrapper">
      {/* Header del barbero */}
      <header className="perfil-header">
        <div className="perfil-avatar">
          {barbero.foto_url ? (
            <img src={barbero.foto_url} alt={barbero.nombre} />
          ) : (
            <span className="avatar-inicial">{barbero.nombre[0]}</span>
          )}
        </div>

        <div className="perfil-info">
          <h1 className="perfil-nombre">{barbero.nombre}</h1>
          {barbero.instagram && (
            <a
              href={`https://instagram.com/${barbero.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="perfil-instagram"
            >
              {barbero.instagram.startsWith("@") ? barbero.instagram : `@${barbero.instagram}`}
            </a>
          )}
        </div>

        <div className="perfil-divider" />

        <p className="perfil-cta">Elige un servicio para reservar tu turno</p>
      </header>

      {/* Lista de servicios */}
      <main className="servicios-lista">
        {barbero.servicios.length === 0 ? (
          <p className="sin-servicios">Este barbero no tiene servicios disponibles aún.</p>
        ) : (
          barbero.servicios.map((servicio) => (
            <button
              key={servicio.id}
              className="servicio-card"
              onClick={() => setServicioSeleccionado(servicio)}
            >
              <div className="servicio-info">
                <span className="servicio-nombre">{servicio.nombre}</span>
                <span className="servicio-duracion">{servicio.duracion_min} min</span>
              </div>
              <div className="servicio-precio">
                <span>${servicio.precio.toLocaleString("es-CL")}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          ))
        )}
      </main>

      <style>{`
        .perfil-wrapper {
          min-height: 100vh;
          max-width: 480px;
          margin: 0 auto;
          padding: 0 0 80px;
        }

        .perfil-header {
          padding: 48px 24px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 12px;
        }

        .perfil-avatar {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid var(--color-border);
          background: var(--color-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 4px;
        }

        .perfil-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-inicial {
          font-family: var(--font-display);
          font-size: 36px;
          color: var(--color-accent);
        }

        .perfil-nombre {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 400;
          color: var(--color-text);
          line-height: 1.2;
        }

        .perfil-instagram {
          font-size: 13px;
          color: var(--color-muted);
          text-decoration: none;
          letter-spacing: 0.02em;
          transition: color 0.15s;
        }

        .perfil-instagram:hover {
          color: var(--color-accent);
        }

        .perfil-divider {
          width: 32px;
          height: 1px;
          background: var(--color-border);
          margin: 8px 0;
        }

        .perfil-cta {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .servicios-lista {
          padding: 0 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .servicio-card {
          width: 100%;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: border-color 0.15s, background 0.15s;
          text-align: left;
        }

        .servicio-card:hover {
          border-color: var(--color-accent);
          background: var(--color-accent-dim);
        }

        .servicio-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .servicio-nombre {
          font-size: 15px;
          font-weight: 500;
          color: var(--color-text);
        }

        .servicio-duracion {
          font-size: 12px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .servicio-precio {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 500;
          color: var(--color-accent);
          white-space: nowrap;
        }

        .servicio-precio svg {
          color: var(--color-muted);
          flex-shrink: 0;
        }

        .sin-servicios {
          text-align: center;
          color: var(--color-muted);
          font-size: 14px;
          padding: 40px 0;
        }
      `}</style>
    </div>
  )
}