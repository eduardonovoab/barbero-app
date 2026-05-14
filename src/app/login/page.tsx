"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button, Input, Card } from "@/components/ui"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)
  const router = useRouter()

  async function handleLogin() {
    if (!email.trim() || !password.trim()) return
    setCargando(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError("Email o contraseña incorrectos.")
      setCargando(false)
      return
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="auth-wrapper">
      <Card className="auth-card">
        <div className="auth-header">
          <h1 className="auth-titulo">Bienvenido</h1>
          <p className="auth-sub">Ingresa a tu panel de reservas</p>
        </div>

        <div className="form-stack">
          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            autoFocus
          />
          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
          />

          {error && <p className="form-error">{error}</p>}

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleLogin}
            loading={cargando}
            disabled={!email.trim() || !password.trim()}
          >
            Ingresar
          </Button>
        </div>

        <p className="auth-footer">
          ¿No tienes cuenta?{" "}
          <Link href="/registro" className="auth-link">Regístrate</Link>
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