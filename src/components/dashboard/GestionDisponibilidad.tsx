"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Disponibilidad } from "@/lib/supabase/types"
import { validarDisponibilidad } from "@/lib/utils/validaciones"

const DIAS = [
  { num: 1, label: "Lunes" },
  { num: 2, label: "Martes" },
  { num: 3, label: "Miércoles" },
  { num: 4, label: "Jueves" },
  { num: 5, label: "Viernes" },
  { num: 6, label: "Sábado" },
  { num: 0, label: "Domingo" },
]

interface Props {
  disponibilidad: Disponibilidad[]
  barberoId: string
}

export default function GestionDisponibilidad({ disponibilidad: inicial, barberoId }: Props) {
  const [disponibilidad, setDisponibilidad] = useState(inicial)
  const [guardando, setGuardando] = useState<number | null>(null)
  const [errores, setErrores] = useState<Record<number, string>>({})

  function getDia(num: number) {
    return disponibilidad.find(d => d.dia_semana === num)
  }

  async function toggleDia(num: number) {
    const existente = getDia(num)
    const supabase = createClient()
    setGuardando(num)

    if (existente) {
      await supabase.from("disponibilidad").delete().eq("id", existente.id)
      setDisponibilidad(prev => prev.filter(d => d.dia_semana !== num))
    } else {
      const { data } = await supabase
        .from("disponibilidad")
        .insert({
          barbero_id: barberoId,
          dia_semana: num,
          hora_inicio: "09:00",
          hora_fin: "19:00",
        })
        .select()
        .single()
      if (data) setDisponibilidad(prev => [...prev, data])
    }

    setGuardando(null)
  }

  async function actualizarHora(
    id: string,
    diaNum: number,
    campo: "hora_inicio" | "hora_fin",
    valor: string
  ) {
    const dia = getDia(diaNum)
    if (!dia) return

    const nuevaInicio = campo === "hora_inicio" ? valor : dia.hora_inicio
    const nuevaFin = campo === "hora_fin" ? valor : dia.hora_fin

    // RN-12: validar mínimo 30 minutos
    const errorHorario = validarDisponibilidad(nuevaInicio, nuevaFin)
    if (errorHorario) {
      setErrores(prev => ({ ...prev, [diaNum]: errorHorario }))
      return
    }

    setErrores(prev => ({ ...prev, [diaNum]: "" }))

    const supabase = createClient()
    await supabase.from("disponibilidad").update({ [campo]: valor }).eq("id", id)
    setDisponibilidad(prev =>
      prev.map(d => d.id === id ? { ...d, [campo]: valor } : d)
    )
  }

  return (
    <div>
      <div className="seccion-header">
        <h1 className="seccion-titulo">Horario semanal</h1>
        <p className="seccion-sub">Activa los días que trabajas y define tu horario</p>
      </div>

      <div className="dias-lista">
        {DIAS.map(({ num, label }) => {
          const dia = getDia(num)
          const activo = !!dia
          const cargando = guardando === num
          const errorDia = errores[num]

          return (
            <div key={num} className={"dia-card" + (activo ? " activo" : "")}>
              <div className="dia-encabezado">
                <span className="dia-nombre">{label}</span>
                <button
                  className={"dia-toggle" + (activo ? " on" : " off")}
                  onClick={() => toggleDia(num)}
                  disabled={cargando}
                >
                  {cargando ? "..." : activo ? "Trabajando" : "Libre"}
                </button>
              </div>

              {activo && dia && (
                <>
                  <div className="dia-horario">
                    <div className="horario-grupo">
                      <label className="horario-label">Desde</label>
                      <input
                        type="time"
                        className="horario-input"
                        value={dia.hora_inicio}
                        onChange={e => actualizarHora(dia.id, num, "hora_inicio", e.target.value)}
                      />
                    </div>
                    <span className="horario-sep">—</span>
                    <div className="horario-grupo">
                      <label className="horario-label">Hasta</label>
                      <input
                        type="time"
                        className="horario-input"
                        value={dia.hora_fin}
                        onChange={e => actualizarHora(dia.id, num, "hora_fin", e.target.value)}
                      />
                    </div>
                  </div>
                  {errorDia && <p className="dia-error">{errorDia}</p>}
                </>
              )}
            </div>
          )
        })}
      </div>

      <style>{`
        .seccion-header { margin-bottom: 24px; }
        .seccion-titulo {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 4px;
        }
        .seccion-sub { font-size: 13px; color: var(--color-muted); font-weight: 300; }
        .dias-lista { display: flex; flex-direction: column; gap: 8px; }
        .dia-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 16px;
          transition: border-color 0.15s;
        }
        .dia-card.activo { border-color: rgba(201,169,110,0.3); }
        .dia-encabezado {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .dia-nombre { font-size: 15px; font-weight: 500; color: var(--color-text); }
        .dia-toggle {
          font-size: 12px;
          padding: 5px 14px;
          border-radius: 20px;
          border: 1px solid;
          cursor: pointer;
          font-family: var(--font-body);
          transition: opacity 0.15s;
        }
        .dia-toggle.on {
          color: #6ec98a;
          border-color: rgba(110,201,138,0.3);
          background: rgba(110,201,138,0.1);
        }
        .dia-toggle.off {
          color: var(--color-muted);
          border-color: var(--color-border);
          background: transparent;
        }
        .dia-toggle:disabled { opacity: 0.5; cursor: not-allowed; }
        .dia-horario {
          display: flex;
          align-items: flex-end;
          gap: 12px;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid var(--color-border);
        }
        .horario-grupo { display: flex; flex-direction: column; gap: 6px; }
        .horario-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-muted);
        }
        .horario-input {
          padding: 10px 12px;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: 8px;
          font-size: 14px;
          color: var(--color-text);
          font-family: var(--font-body);
          outline: none;
          transition: border-color 0.15s;
          color-scheme: dark;
        }
        .horario-input:focus { border-color: var(--color-accent); }
        .horario-sep { font-size: 16px; color: var(--color-muted); padding-bottom: 10px; }
        .dia-error { font-size: 12px; color: #e07070; margin-top: 8px; }
      `}</style>
    </div>
  )
}