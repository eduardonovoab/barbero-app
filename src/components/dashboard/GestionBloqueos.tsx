"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Bloqueo } from "@/lib/supabase/types"
import { formatearFecha } from "@/lib/utils/horarios"
import { validarBloqueo } from "@/lib/utils/validaciones"
import { Button, Input, Card } from "@/components/ui"

interface Props {
  bloqueos: Bloqueo[]
  barberoId: string
}

const FORM_VACIO = {
  fecha: "",
  dia_completo: true,
  hora_inicio: "09:00",
  hora_fin: "18:00",
  motivo: "",
}

export default function GestionBloqueos({ bloqueos: inicial, barberoId }: Props) {
  const [bloqueos, setBloqueos] = useState(inicial)
  const [form, setForm] = useState(FORM_VACIO)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hoy = new Date().toISOString().split("T")[0]

  async function guardar() {
    // RN-13: validar bloqueo
    const errorBloqueo = validarBloqueo(
      form.fecha,
      form.dia_completo ? null : form.hora_inicio,
      form.dia_completo ? null : form.hora_fin
    )
    if (errorBloqueo) { setError(errorBloqueo); return }

    setGuardando(true)
    setError(null)
    const supabase = createClient()

    const { data, error } = await supabase
      .from("bloqueos")
      .insert({
        barbero_id: barberoId,
        fecha: form.fecha,
        hora_inicio: form.dia_completo ? null : form.hora_inicio,
        hora_fin: form.dia_completo ? null : form.hora_fin,
        motivo: form.motivo.trim() || null,
      })
      .select()
      .single()

    if (error) { setError("Error al guardar."); setGuardando(false); return }

    setBloqueos(prev =>
      [...prev, data].sort((a, b) => a.fecha.localeCompare(b.fecha))
    )
    setForm(FORM_VACIO)
    setGuardando(false)
  }

  async function eliminar(id: string) {
    const supabase = createClient()
    await supabase.from("bloqueos").delete().eq("id", id)
    setBloqueos(prev => prev.filter(b => b.id !== id))
  }

  return (
    <div className="seccion">
      <div className="seccion-header">
        <h1 className="seccion-titulo">Bloqueos</h1>
        <p className="seccion-sub">Bloquea días o franjas horarias para compromisos personales</p>
      </div>

      <Card titulo="Nuevo bloqueo">
        <div className="form-stack">
          <Input
            label="Fecha"
            type="date"
            value={form.fecha}
            min={hoy}
            onChange={e => setForm(p => ({ ...p, fecha: e.target.value }))}
          />

          <div className="form-grupo">
            <span className="input-label">Tipo de bloqueo</span>
            <div className="tipo-opciones">
              <button
                className={"tipo-btn" + (form.dia_completo ? " activo" : "")}
                onClick={() => setForm(p => ({ ...p, dia_completo: true }))}
              >
                Día completo
              </button>
              <button
                className={"tipo-btn" + (!form.dia_completo ? " activo" : "")}
                onClick={() => setForm(p => ({ ...p, dia_completo: false }))}
              >
                Franja horaria
              </button>
            </div>
          </div>

          {!form.dia_completo && (
            <div className="form-fila">
              <Input
                label="Desde"
                type="time"
                value={form.hora_inicio}
                onChange={e => setForm(p => ({ ...p, hora_inicio: e.target.value }))}
              />
              <Input
                label="Hasta"
                type="time"
                value={form.hora_fin}
                onChange={e => setForm(p => ({ ...p, hora_fin: e.target.value }))}
              />
            </div>
          )}

          <Input
            label="Motivo (opcional)"
            placeholder="Ej: Vacaciones, médico..."
            value={form.motivo}
            onChange={e => setForm(p => ({ ...p, motivo: e.target.value }))}
          />

          {error && <p className="form-error">{error}</p>}

          <div className="form-acciones">
            <Button
              variant="primary"
              onClick={guardar}
              loading={guardando}
              disabled={!form.fecha}
            >
              Agregar bloqueo
            </Button>
          </div>
        </div>
      </Card>

      {bloqueos.length === 0 ? (
        <div className="estado-vacio">
          <p className="vacio-titulo">Sin bloqueos próximos</p>
          <p className="vacio-sub">Agrega bloqueos cuando necesites tiempo libre</p>
        </div>
      ) : (
        <div className="lista">
          {bloqueos.map(b => (
            <div key={b.id} className="bloqueo-card">
              <div className="bloqueo-info">
                <span className="bloqueo-fecha">{formatearFecha(b.fecha)}</span>
                <span className="bloqueo-detalle">
                  {!b.hora_inicio
                    ? "Día completo"
                    : b.hora_inicio.slice(0, 5) + " — " + b.hora_fin!.slice(0, 5)}
                  {b.motivo ? " · " + b.motivo : ""}
                </span>
              </div>
              <Button variant="danger" size="sm" onClick={() => eliminar(b.id)}>
                Eliminar
              </Button>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .seccion { display: flex; flex-direction: column; gap: 16px; }
        .seccion-header { margin-bottom: 8px; }
        .seccion-titulo {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 4px;
        }
        .seccion-sub { font-size: 13px; color: var(--color-muted); font-weight: 300; }
        .form-stack { display: flex; flex-direction: column; gap: 16px; }
        .form-fila { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .form-grupo { display: flex; flex-direction: column; gap: 8px; }
        .input-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-muted);
        }
        .tipo-opciones { display: flex; gap: 8px; }
        .tipo-btn {
          flex: 1;
          padding: 10px;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: 8px;
          font-size: 13px;
          color: var(--color-muted);
          cursor: pointer;
          font-family: var(--font-body);
          transition: all 0.15s;
        }
        .tipo-btn.activo {
          border-color: var(--color-accent);
          color: var(--color-accent);
          background: var(--color-accent-dim);
        }
        .form-error { font-size: 13px; color: #e07070; }
        .form-acciones { display: flex; justify-content: flex-end; }
        .lista { display: flex; flex-direction: column; gap: 8px; }
        .bloqueo-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          padding: 14px 16px;
          gap: 12px;
        }
        .bloqueo-info { display: flex; flex-direction: column; gap: 3px; }
        .bloqueo-fecha { font-size: 14px; font-weight: 500; color: var(--color-text); }
        .bloqueo-detalle { font-size: 12px; color: var(--color-muted); font-weight: 300; }
        .estado-vacio { text-align: center; padding: 48px 0; }
        .vacio-titulo {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 400;
          color: var(--color-muted);
          margin-bottom: 8px;
        }
        .vacio-sub { font-size: 13px; color: var(--color-muted); font-weight: 300; opacity: 0.6; }
      `}</style>
    </div>
  )
}