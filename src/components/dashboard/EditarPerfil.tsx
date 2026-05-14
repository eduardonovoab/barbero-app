"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Barbero } from "@/lib/supabase/types"
import { Button, Input, Card } from "@/components/ui"

interface Props {
  barbero: Barbero
}

export default function EditarPerfil({ barbero }: Props) {
  const [nombre, setNombre] = useState(barbero.nombre)
  const [telefono, setTelefono] = useState(barbero.telefono ?? "")
  const [instagram, setInstagram] = useState(barbero.instagram ?? "")
  const [guardando, setGuardando] = useState(false)
  const [exito, setExito] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [subiendo, setSubiendo] = useState(false)
  const [fotoUrl, setFotoUrl] = useState(barbero.foto_url ?? "")
  const [copiado, setCopiado] = useState(false)

  const linkPublico = "/b/" + barbero.slug

  async function guardar() {
    if (!nombre.trim()) { setError("El nombre es requerido."); return }
    setGuardando(true)
    setError(null)
    setExito(false)

    const supabase = createClient()
    const { error } = await supabase
      .from("barberos")
      .update({
        nombre: nombre.trim(),
        telefono: telefono.trim() || null,
        instagram: instagram.trim() || null,
        foto_url: fotoUrl || null,
      })
      .eq("id", barbero.id)

    if (error) {
      setError("Error al guardar los cambios.")
    } else {
      setExito(true)
      setTimeout(() => setExito(false), 3000)
    }
    setGuardando(false)
  }

  async function subirFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0]
    if (!archivo) return

    if (archivo.size > 2 * 1024 * 1024) {
      setError("La foto debe pesar menos de 2MB.")
      return
    }

    setSubiendo(true)
    setError(null)

    const supabase = createClient()
    const ext = archivo.name.split(".").pop()
    const path = barbero.id + "/foto." + ext

    const { error: uploadError } = await supabase.storage
      .from("fotos")
      .upload(path, archivo, { upsert: true })

    if (uploadError) {
      setError("Error al subir la foto.")
      setSubiendo(false)
      return
    }

    const { data } = supabase.storage.from("fotos").getPublicUrl(path)
    setFotoUrl(data.publicUrl + "?t=" + Date.now())
    setSubiendo(false)
  }

  function copiarLink() {
    navigator.clipboard.writeText(window.location.origin + linkPublico)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="seccion">
      <div className="seccion-header">
        <h1 className="seccion-titulo">Mi perfil</h1>
        <p className="seccion-sub">Así te ven tus clientes cuando entran a tu link</p>
      </div>

      {/* Link público */}
      <Card accent>
        <div className="link-row">
          <div className="link-info">
            <span className="link-label">Tu link de reservas</span>
            <span className="link-url">
              {typeof window !== "undefined" ? window.location.origin : ""}
              {linkPublico}
            </span>
          </div>
          <Button variant="primary" size="sm" onClick={copiarLink}>
            {copiado ? "Copiado" : "Copiar"}
          </Button>
        </div>
      </Card>

      {/* Foto */}
      <Card titulo="Foto de perfil">
        <div className="foto-wrapper">
          <div className="foto-preview">
            {fotoUrl ? (
              <img src={fotoUrl} alt={nombre} className="foto-img" />
            ) : (
              <span className="foto-inicial">{nombre[0]?.toUpperCase()}</span>
            )}
          </div>
          <div className="foto-acciones">
            <label className="btn-subir">
              {subiendo ? "Subiendo..." : "Cambiar foto"}
              <input
                type="file"
                accept="image/*"
                onChange={subirFoto}
                style={{ display: "none" }}
                disabled={subiendo}
              />
            </label>
            <span className="foto-hint">JPG o PNG, máximo 2MB</span>
          </div>
        </div>
      </Card>

      {/* Datos */}
      <Card titulo="Datos personales">
        <div className="form-stack">
          <Input
            label="Nombre"
            placeholder="Tu nombre completo"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            error={error && !nombre.trim() ? "Requerido" : undefined}
          />
          <Input
            label="Teléfono"
            placeholder="+56 9 1234 5678"
            value={telefono}
            onChange={e => setTelefono(e.target.value)}
          />
          <Input
            label="Instagram"
            placeholder="@tunombre"
            value={instagram}
            onChange={e => setInstagram(e.target.value)}
          />

          {error && <p className="form-error">{error}</p>}
          {exito && <p className="form-exito">Cambios guardados</p>}

          <div className="form-acciones">
            <Button
              variant="primary"
              onClick={guardar}
              loading={guardando}
              disabled={!nombre.trim()}
            >
              Guardar cambios
            </Button>
          </div>
        </div>
      </Card>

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

        .seccion-sub {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .link-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .link-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          overflow: hidden;
        }

        .link-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-accent);
        }

        .link-url {
          font-size: 13px;
          color: var(--color-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .foto-wrapper {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .foto-preview {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .foto-img { width: 100%; height: 100%; object-fit: cover; }

        .foto-inicial {
          font-family: var(--font-display);
          font-size: 28px;
          color: var(--color-accent);
        }

        .foto-acciones { display: flex; flex-direction: column; gap: 6px; }

        .btn-subir {
          display: inline-block;
          padding: 9px 16px;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: 8px;
          font-size: 13px;
          color: var(--color-text);
          cursor: pointer;
          font-family: var(--font-body);
          transition: border-color 0.15s;
        }
        .btn-subir:hover { border-color: var(--color-accent); }

        .foto-hint {
          font-size: 11px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .form-stack { display: flex; flex-direction: column; gap: 16px; }

        .form-error { font-size: 13px; color: #e07070; }
        .form-exito { font-size: 13px; color: #6ec98a; }

        .form-acciones { display: flex; justify-content: flex-end; }
      `}</style>
    </div>
  )
}