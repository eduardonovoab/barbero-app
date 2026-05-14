"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface Props {
  barbero: { nombre: string; slug: string } | null
}

export default function DashboardNav({ barbero }: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const [menuAbierto, setMenuAbierto] = useState(false)

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  const links = [
    { href: "/dashboard", label: "Agenda" },
    { href: "/dashboard/semana", label: "Semana" },
    { href: "/dashboard/servicios", label: "Servicios" },
    { href: "/dashboard/disponibilidad", label: "Horario" },
    { href: "/dashboard/bloqueos", label: "Bloqueos" },
    { href: "/dashboard/perfil", label: "Perfil" },
  ]

  const perfilUrl = "/b/" + (barbero?.slug ?? "")
  const paginaActual = links.find(l => l.href === pathname)?.label ?? "Panel"

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">

          {/* Logo */}
          <span className="nav-logo">Turnify</span>

          {/* Links desktop */}
          <div className="nav-links-desktop">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={"nav-link" + (pathname === link.href ? " activo" : "")}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Acciones desktop */}
          <div className="nav-acciones-desktop">
            {barbero?.slug && (
              <a
                href={perfilUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-btn-perfil"
              >
                Ver mi perfil
              </a>
            )}
            <button className="nav-logout" onClick={handleLogout}>
              Salir
            </button>
          </div>

          {/* Mobile: página actual + hamburger */}
          <div className="nav-mobile-header">
            <span className="nav-pagina-actual">{paginaActual}</span>
            <button
              className="nav-hamburger"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-label="Menú"
            >
              {menuAbierto ? (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* Menú mobile desplegable */}
      {menuAbierto && (
        <div className="nav-menu-mobile">
          <div className="menu-links">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={"menu-link" + (pathname === link.href ? " activo" : "")}
                onClick={() => setMenuAbierto(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="menu-footer">
            <span className="menu-nombre">{barbero?.nombre}</span>
            <div className="menu-acciones">
              {barbero?.slug && (
                <a
                  href={perfilUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-btn-perfil"
                  onClick={() => setMenuAbierto(false)}
                >
                  Ver mi perfil
                </a>
              )}
              <button className="menu-logout" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .nav {
          background: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-inner {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          align-items: center;
          height: 52px;
          gap: 8px;
        }

        .nav-logo {
          font-family: var(--font-display);
          font-size: 18px;
          color: var(--color-accent);
          letter-spacing: -0.02em;
          flex-shrink: 0;
          margin-right: 12px;
        }

        /* Desktop links */
        .nav-links-desktop {
          display: flex;
          gap: 2px;
          flex: 1;
        }

        .nav-link {
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 13px;
          color: var(--color-muted);
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.15s, background 0.15s;
        }
        .nav-link:hover { color: var(--color-text); background: rgba(255,255,255,0.04); }
        .nav-link.activo {
          color: var(--color-text);
          background: var(--color-border);
        }

        /* Desktop acciones */
        .nav-acciones-desktop {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .nav-btn-perfil {
          font-size: 12px;
          color: var(--color-accent);
          text-decoration: none;
          white-space: nowrap;
          padding: 6px 12px;
          border: 1px solid rgba(201,169,110,0.3);
          border-radius: 6px;
          transition: opacity 0.15s;
        }
        .nav-btn-perfil:hover { opacity: 0.8; }

        .nav-logout {
          font-size: 12px;
          color: var(--color-muted);
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.15s;
          font-family: var(--font-body);
          padding: 6px 4px;
          white-space: nowrap;
        }
        .nav-logout:hover { color: var(--color-text); }

        /* Mobile header */
        .nav-mobile-header {
          display: none;
          flex: 1;
          align-items: center;
          justify-content: space-between;
        }

        .nav-pagina-actual {
          font-size: 15px;
          font-weight: 500;
          color: var(--color-text);
        }

        .nav-hamburger {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-text);
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Mobile menu */
        .nav-menu-mobile {
          display: none;
          position: sticky;
          top: 52px;
          z-index: 99;
          background: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
          flex-direction: column;
        }

        .menu-links {
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .menu-link {
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 15px;
          color: var(--color-muted);
          text-decoration: none;
          transition: color 0.15s, background 0.15s;
        }
        .menu-link:hover { color: var(--color-text); background: rgba(255,255,255,0.04); }
        .menu-link.activo {
          color: var(--color-text);
          background: var(--color-border);
          font-weight: 500;
        }

        .menu-footer {
          padding: 16px 28px;
          border-top: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .menu-nombre {
          font-family: var(--font-display);
          font-size: 15px;
          color: var(--color-text);
        }

        .menu-acciones {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .menu-btn-perfil {
          font-size: 13px;
          color: var(--color-accent);
          text-decoration: none;
          transition: opacity 0.15s;
        }
        .menu-btn-perfil:hover { opacity: 0.8; }

        .menu-logout {
          font-size: 13px;
          color: var(--color-muted);
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-body);
          transition: color 0.15s;
        }
        .menu-logout:hover { color: var(--color-text); }

        /* Responsive */
        @media (max-width: 640px) {
          .nav-links-desktop { display: none; }
          .nav-acciones-desktop { display: none; }
          .nav-mobile-header { display: flex; }
          .nav-menu-mobile { display: flex; }
        }
      `}</style>
    </>
  )
}