"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button, Input, Card } from "@/components/ui"
import { validarNombre, validarEmail, validarPassword } from "@/lib/utils/validaciones"

export default function RegistroPage() {
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [telefono, setTelefono] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)
  const router = useRouter()

  function generarSlug(nombre: string): string {
    return nombre
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
  }

  // Indicadores de fortaleza de contraseña
  const passRules = [
    { label: "8 caracteres mínimo", ok: password.length >= 8 },
    { label: "Una mayúscula", ok: /[A-Z]/.test(password) },
    { label: "Un número", ok: /[0-9]/.test(password) },
  ]

  async function handleRegistro() {
    // Validaciones antes de enviar
    const errorNombre = validarNombre(nombre)
    if (errorNombre) { setError(errorNombre); return }

    const errorEmail = validarEmail(email)
    if (errorEmail) { setError(errorEmail); return }

    const errorPass = validarPassword(password)
    if (errorPass) { setError(errorPass); return }

    setCargando(true)
    setError(null)

    const supabase = createClient()

    // 1. Crear usuario en Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (authError || !authData.user) {
      setError(authError?.message ?? "Error al crear la cuenta.")
      setCargando(false)
      return
    }

    // 2. Crear perfil del barbero
    const slug = generarSlug(nombre)

    const { error: barberoError } = await supabase
      .from("barberos")
      .insert({
        id: authData.user.id,
        nombre: nombre.trim(),
        telefono: telefono.trim() || null,
        slug,
        activo: true,
      })

    if (barberoError) {
      if (barberoError.code === "23505") {
        const slugUnico = slug + "-" + Date.now().toString().slice(-4)
        const { error: reintento } = await supabase
          .from("barberos")
          .insert({
            id: authData.user.id,
            nombre: nombre.trim(),
            telefono: telefono.trim() || null,
            slug: slugUnico,
            activo: true,
          })

        if (reintento) {
          setError("Error al crear el perfil. Intenta nuevamente.")
          setCargando(false)
          return
        }
      } else {
        setError("Error al crear el perfil. Intenta nuevamente.")
        setCargando(false)
        return
      }
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="auth-wrapper">
      <Card className="auth-card">
        <div className="auth-header">
          <h1 className="auth-titulo">Crear cuenta</h1>
          <p className="auth-sub">Configura tu perfil de barbero</p>
        </div>

        <div className="form-stack">
          <Input
            label="Nombre completo"
            placeholder="Miguel Rojas"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            autoFocus
          />

          <Input
            label="Teléfono"
            type="tel"
            placeholder="+56 9 1234 5678"
            value={telefono}
            onChange={e => setTelefono(e.target.value)}
            hint="Opcional — tus clientes podrán contactarte por WhatsApp"
          />

          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <div className="password-campo">
            <Input
              label="Contraseña"
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {password && (
              <div className="password-hints">
                {passRules.map(r => (
                  <span key={r.label} className={"hint" + (r.ok ? " ok" : "")}>
                    {r.ok ? "✓" : "○"} {r.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {error && <p className="form-error">{error}</p>}

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleRegistro}
            loading={cargando}
            disabled={!nombre.trim() || !email.trim() || !password.trim()}
          >
            Crear cuenta
          </Button>
        </div>

        <p className="auth-footer">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="auth-link">Ingresar</Link>
        </p>
      </Card>

      <style>{`
        .auth-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .auth-card { width: 100%; max-width: 400px; }

        .auth-header {
          margin-bottom: 28px;
          text-align: center;
        }

        .auth-titulo {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 6px;
        }

        .auth-sub {
          font-size: 13px;
          color: var(--color-muted);
          font-weight: 300;
        }

        .form-stack { display: flex; flex-direction: column; gap: 16px; }

        .password-campo { display: flex; flex-direction: column; gap: 8px; }

        .password-hints {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 0 2px;
        }

        .hint {
          font-size: 12px;
          color: var(--color-muted);
          font-weight: 300;
          transition: color 0.15s;
        }
        .hint.ok { color: #6ec98a; }

        .form-error { font-size: 13px; color: #e07070; }

        .auth-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 13px;
          color: var(--color-muted);
        }

        .auth-link {
          color: var(--color-accent);
          text-decoration: none;
          transition: opacity 0.15s;
        }
        .auth-link:hover { opacity: 0.8; }
      `}</style>
    </div>
  )
}