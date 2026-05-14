import Link from "next/link"

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "24px",
      gap: "16px",
    }}>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "64px", color: "var(--color-border)", lineHeight: 1 }}>
        404
      </p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: 400, color: "var(--color-text)" }}>
        Barbero no encontrado
      </h1>
      <p style={{ fontSize: "14px", color: "var(--color-muted)", fontWeight: 300 }}>
        El link que usaste no es válido o el barbero desactivó su perfil.
      </p>
    </div>
  )
}