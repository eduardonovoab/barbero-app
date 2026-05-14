type Variant = "success" | "warning" | "danger" | "muted"

interface Props {
  children: React.ReactNode
  variant?: Variant
}

const ESTILOS: Record<Variant, { color: string; bg: string; border: string }> = {
  success: {
    color: "#6ec98a",
    bg: "rgba(110,201,138,0.1)",
    border: "rgba(110,201,138,0.3)",
  },
  warning: {
    color: "#c9a96e",
    bg: "rgba(201,169,110,0.1)",
    border: "rgba(201,169,110,0.3)",
  },
  danger: {
    color: "#e07070",
    bg: "rgba(224,112,112,0.1)",
    border: "rgba(224,112,112,0.3)",
  },
  muted: {
    color: "var(--color-muted)",
    bg: "transparent",
    border: "var(--color-border)",
  },
}

export default function Badge({ children, variant = "muted" }: Props) {
  const e = ESTILOS[variant]

  return (
    <>
      <span
        className="badge"
        style={{ color: e.color, background: e.bg, borderColor: e.border }}
      >
        {children}
      </span>

      <style>{`
        .badge {
          display: inline-flex;
          align-items: center;
          font-size: 11px;
          font-weight: 500;
          padding: 3px 8px;
          border-radius: 20px;
          border: 1px solid;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }
      `}</style>
    </>
  )
}