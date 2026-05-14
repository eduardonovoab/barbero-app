"use client"

import type { BarberoConServicios, Servicio } from "@/lib/supabase/types"
import { useReserva } from "./useReserva"
import PasoFecha from "./Pasofecha"
import PasoDatos from "./Pasodato"
import PasoConfirmacion from "./pasoconfirmacion"

interface Props {
  barbero: BarberoConServicios
  servicio: Servicio
  onVolver: () => void
}

export default function FlujoReserva({ barbero, servicio, onVolver }: Props) {
  const reserva = useReserva({ barbero, servicio })

  return (
    <div className="flujo-wrapper">

      {reserva.paso === "confirmacion" && reserva.reservaCreada && (
        <PasoConfirmacion
          reserva={reserva.reservaCreada}
          servicio={servicio}
          barbero={barbero}
          onVolver={onVolver}
        />
      )}

      {reserva.paso === "datos" && (
        <PasoDatos
          servicio={servicio}
          fecha={reserva.fechaSeleccionada!}
          hora={reserva.horaSeleccionada!}
          nombre={reserva.nombre}
          telefono={reserva.telefono}
          error={reserva.error}
          enviando={reserva.enviando}
          onNombreChange={reserva.setNombre}
          onTelefonoChange={reserva.setTelefono}
          onConfirmar={reserva.confirmar}
          onVolver={() => reserva.setPaso("fecha")}
        />
      )}

      {reserva.paso === "fecha" && (
        <PasoFecha
          diasDisponibles={reserva.diasDisponibles}
          fechaSeleccionada={reserva.fechaSeleccionada}
          horaSeleccionada={reserva.horaSeleccionada}
          slotsDisponibles={reserva.slotsDisponibles}
          cargandoSlots={reserva.cargandoSlots}
          onFechaClick={reserva.seleccionarFecha}
          onHoraClick={reserva.setHoraSeleccionada}
          onContinuar={() => reserva.setPaso("datos")}
          onVolver={onVolver}
        />
      )}

      <style>{`
        .flujo-wrapper {
          min-height: 100vh;
          max-width: 480px;
          margin: 0 auto;
          padding: 24px 16px 80px;
        }

        .flujo-header {
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--color-border);
        }

        .flujo-titulo {
          font-family: var(--font-display);
          font-size: 24px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 4px;
        }

        .flujo-sub {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }
      `}</style>
    </div>
  )
}