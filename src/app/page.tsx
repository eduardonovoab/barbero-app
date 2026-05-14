import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="landing">

      {/* Nav */}
      <nav className="landing-nav">
        <span className="landing-logo">Turnify</span>
        <div className="nav-acciones">
          <Link href="/login" className="nav-link">Ingresar</Link>
          <Link href="/registro" className="nav-btn">Crear cuenta</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">Para barberos independientes</div>
        <h1 className="hero-titulo">
          Tu agenda online.<br />
          <span className="hero-acento">Sin WhatsApp.</span>
        </h1>
        <p className="hero-sub">
          Comparte tu link, tus clientes reservan solos.
          Tú ves tu agenda en tiempo real.
        </p>
        <div className="hero-acciones">
          <Link href="/registro" className="btn-primario">
            Crear mi perfil gratis
          </Link>
          <Link href="/b/miguel-rojas" className="btn-secundario" target="_blank">
            Ver demo
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        {[
          {
            titulo: "Un link para todo",
            desc: "Comparte tuapp.cl/tu-nombre en Instagram o WhatsApp. Tus clientes reservan en 30 segundos.",
          },
          {
            titulo: "Sin choques de horario",
            desc: "El sistema bloquea automáticamente los horarios ocupados. Nunca más dos clientes a la misma hora.",
          },
          {
            titulo: "Tu agenda en tiempo real",
            desc: "Ve quién viene hoy, confirma o cancela turnos, y bloquea horas con un clic.",
          },
        ].map((f) => (
          <div key={f.titulo} className="feature-card">
            <h3 className="feature-titulo">{f.titulo}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA final */}
      <section className="cta">
        <h2 className="cta-titulo">Empieza hoy, gratis</h2>
        <p className="cta-sub">Sin tarjeta de crédito. Sin complicaciones.</p>
        <Link href="/registro" className="btn-primario">
          Crear mi cuenta
        </Link>
      </section>

      <footer className="footer">
        <span>Turnify · Hecho para barberos</span>
      </footer>

      <style>{`
        .landing {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Nav */
        .landing-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 32px;
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          background: var(--color-bg);
          z-index: 10;
        }

        .landing-logo {
          font-family: var(--font-display);
          font-size: 22px;
          color: var(--color-accent);
          letter-spacing: -0.02em;
        }

        .nav-acciones {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-link {
          font-size: 14px;
          color: var(--color-muted);
          text-decoration: none;
          padding: 8px 12px;
          transition: color 0.15s;
        }
        .nav-link:hover { color: var(--color-text); }

        .nav-btn {
          font-size: 13px;
          font-weight: 500;
          color: #0e0e0e;
          background: var(--color-accent);
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 8px;
          transition: opacity 0.15s;
        }
        .nav-btn:hover { opacity: 0.88; }

        /* Hero */
        .hero {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 80px 24px 60px;
          max-width: 680px;
          margin: 0 auto;
          width: 100%;
        }

        .hero-badge {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-accent);
          background: var(--color-accent-dim);
          border: 1px solid rgba(201,169,110,0.2);
          padding: 5px 14px;
          border-radius: 20px;
          margin-bottom: 28px;
        }

        .hero-titulo {
          font-family: var(--font-display);
          font-size: clamp(40px, 8vw, 64px);
          font-weight: 400;
          color: var(--color-text);
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .hero-acento {
          color: var(--color-accent);
          font-style: italic;
        }

        .hero-sub {
          font-size: 17px;
          color: var(--color-muted);
          font-weight: 300;
          line-height: 1.6;
          max-width: 440px;
          margin-bottom: 40px;
        }

        .hero-acciones {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .btn-primario {
          padding: 14px 28px;
          background: var(--color-accent);
          color: #0e0e0e;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.15s;
          font-family: var(--font-body);
          display: inline-block;
        }
        .btn-primario:hover { opacity: 0.88; }

        .btn-secundario {
          padding: 14px 28px;
          background: transparent;
          color: var(--color-muted);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          font-size: 15px;
          cursor: pointer;
          text-decoration: none;
          transition: color 0.15s, border-color 0.15s;
          font-family: var(--font-body);
          display: inline-block;
        }
        .btn-secundario:hover {
          color: var(--color-text);
          border-color: var(--color-muted);
        }

        /* Features */
        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
          padding: 0 24px 80px;
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
        }

        .feature-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 24px;
        }

        .feature-titulo {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 10px;
        }

        .feature-desc {
          font-size: 14px;
          color: var(--color-muted);
          font-weight: 300;
          line-height: 1.6;
        }

        /* CTA */
        .cta {
          text-align: center;
          padding: 80px 24px;
          border-top: 1px solid var(--color-border);
          background: var(--color-surface);
        }

        .cta-titulo {
          font-family: var(--font-display);
          font-size: 36px;
          font-weight: 400;
          color: var(--color-text);
          margin-bottom: 10px;
        }

        .cta-sub {
          font-size: 14px;
          color: var(--color-muted);
          font-weight: 300;
          margin-bottom: 28px;
        }

        /* Footer */
        .footer {
          text-align: center;
          padding: 24px;
          font-size: 12px;
          color: var(--color-muted);
          border-top: 1px solid var(--color-border);
        }
      `}</style>
    </div>
  )
}