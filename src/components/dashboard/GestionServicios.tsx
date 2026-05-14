"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Servicio } from "@/lib/supabase/types"
import { Button, Input, Card } from "@/components/ui"
import { validarServicio } from "@/lib/utils/validaciones"

interface Props {
  servicios: Servicio[]
  barberoId: string
}

const VACIO = { nombre: "", duracion_min: 30, precio: 0 }

export default function GestionServicios({ servicios: inicial, barberoId }: Props) {
  const [servicios, setServicios] = useState(inicial)
  const [form, setForm] = useState(VACIO)
  const [editando, setEditando] = useState<string | null>(null)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function resetForm() {
    setForm(VACIO)
    setEditando(null)
    setError(null)
  }

  function iniciarEdicion(s: Servicio) {
    setEditando(s.id)
    setForm({ nombre: s.nombre, duracion_min: s.duracion_min, precio: s.precio })
  }

  async function guardar() {
    // RN-12 aplicado a servicios
    const errorServicio = validarServicio(form.nombre, form.duracion_min, form.precio)
    if (errorServicio) { setError(errorServicio); return }

    setGuardando(true)
    setError(null)
    const supabase = createClient()

    if (editando) {
      const { data, error } = await supabase
        .from("servicios")
        .update({
          nombre: form.nombre.trim(),
          duracion_min: form.duracion_min,
          precio: form.precio,
        })
        .eq("id", editando)
        .select()
        .single()

      if (error) { setError("Error al guardar."); setGuardando(false); return }
      setServicios(prev => prev.map(s => s.id === editando ? data : s))
    } else {
      const { data, error } = await supabase
        .from("servicios")
        .insert({
          barbero_id: barberoId,
          nombre: form.nombre.trim(),
          duracion_min: form.duracion_min,
          precio: form.precio,
          activo: true,
        })
        .select()
        .single()

      if (error) { setError("Error al guardar."); setGuardando(false); return }
      setServicios(prev => [...prev, data])
    }

    setGuardando(false)
    resetForm()
  }

  async function toggleActivo(s: Servicio) {
    const supabase = createClient()
    await supabase.from("servicios").update({ activo: !s.activo }).eq("id", s.id)
    setServicios(prev => prev.map(x => x.id === s.id ? { ...x, activo: !x.activo } : x))
  }

  // RN-11: verificar si tiene reservas activas antes de eliminar
  async function eliminar(id: string) {
    const supabase = createClient()

    const { count } = await supabase
      .from("reservas")
      .select("id", { count: "exact", head: true })
      .eq("servicio_id", id)
      .in("estado", ["pendiente", "confirmada"])

    if (count && count > 0) {
      setError(
        "No puedes eliminar este servicio porque tiene " +
        count +
        " reserva(s) activa(s). Desactívalo en su lugar."
      )
      return
    }

    if (!confirm("¿Eliminar este servicio?")) return
    await supabase.from("servicios").delete().eq("id", id)
    setServicios(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="seccion">
      <div className="seccion-header">
        <h1 className="seccion-titulo">Servicios</h1>
        <p className="seccion-sub">Define qué ofreces, cuánto cobras y cuánto dura cada servicio</p>
      </div>

      <Card titulo={editando ? "Editar servicio" : "Nuevo servicio"}>
        <div className="form-stack">
          <Input
            label="Nombre"
            placeholder="Ej: Corte + barba"
            value={form.nombre}
            onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
          />

          <div className="form-fila">
            <Input
              label="Duración (min)"
              type="number"
              min={5}
              max={240}
              step={5}
              value={form.duracion_min}
              onChange={e => setForm(p => ({ ...p, duracion_min: Number(e.target.value) }))}
              hint="Entre 5 y 240 minutos"
            />
            <Input
              label="Precio (CLP)"
              type="number"
              min={0}
              step={500}
              value={form.precio}
              onChange={e => setForm(p => ({ ...p, precio: Number(e.target.value) }))}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-acciones">
            {editando && (
              <Button variant="secondary" onClick={resetForm}>
                Cancelar
              </Button>
            )}
            <Button
              variant="primary"
              onClick={guardar}
              loading={guardando}
              disabled={!form.nombre.trim()}
            >
              {editando ? "Guardar cambios" : "Agregar servicio"}
            </Button>
          </div>
        </div>
      </Card>

      {servicios.length === 0 ? (
        <div className="estado-vacio">
          <p className="vacio-titulo">Sin servicios aún</p>
          <p className="vacio-sub">Agrega tu primer servicio para que los clientes puedan reservar</p>
        </div>
      ) : (
        <div className="lista">
          {servicios.map(s => (
            <div key={s.id} className={"servicio-item" + (!s.activo ? " inactivo" : "")}>
              <div className="servicio-info">
                <span className="servicio-nombre">{s.nombre}</span>
                <span className="servicio-meta">
                  {s.duracion_min + " min · $" + s.precio.toLocaleString("es-CL")}
                </span>
              </div>
              <div className="servicio-acciones">
                <button
                  className={"toggle-activo" + (s.activo ? " on" : " off")}
                  onClick={() => toggleActivo(s)}
                >
                  {s.activo ? "Activo" : "Inactivo"}
                </button>
                <Button variant="ghost" size="sm" onClick={() => iniciarEdicion(s)}>
                  Editar
                </Button>
                <Button variant="danger" size="sm" onClick={() => eliminar(s.id)}>
                  ×
                </Button>
              </div>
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
        .form-error { font-size: 13px; color: #e07070; }
        .form-acciones { display: flex; gap: 8px; justify-content: flex-end; }
        .lista { display: flex; flex-direction: column; gap: 8px; }
        .servicio-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          padding: 14px 16px;
          transition: opacity 0.15s;
        }
        .servicio-item.inactivo { opacity: 0.5; }
        .servicio-info { display: flex; flex-direction: column; gap: 3px; }
        .servicio-nombre { font-size: 14px; font-weight: 500; color: var(--color-text); }
        .servicio-meta { font-size: 12px; color: var(--color-muted); font-weight: 300; }
        .servicio-acciones { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
        .toggle-activo {
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 20px;
          border: 1px solid;
          cursor: pointer;
          font-family: var(--font-body);
          transition: opacity 0.15s;
        }
        .toggle-activo.on {
          color: #6ec98a;
          border-color: rgba(110,201,138,0.3);
          background: rgba(110,201,138,0.1);
        }
        .toggle-activo.off {
          color: var(--color-muted);
          border-color: var(--color-border);
          background: transparent;
        }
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