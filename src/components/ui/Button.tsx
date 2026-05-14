import { ButtonHTMLAttributes } from "react"

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost"
  size?: "sm" | "md" | "lg"
  fullWidth?: boolean
  loading?: boolean
}

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: Props) {
  const base = "btn-base"
  const v = "btn-" + variant
  const s = "btn-size-" + size
  const w = fullWidth ? "btn-full" : ""

  return (
    <>
      <button
        className={[base, v, s, w, className].filter(Boolean).join(" ")}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <span className="btn-spinner" /> : null}
        {children}
      </button>

      <style>{`
        .btn-base {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: var(--font-body);
          font-weight: 500;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: opacity 0.15s, background 0.15s, color 0.15s, border-color 0.15s;
          white-space: nowrap;
          text-decoration: none;
        }
        .btn-base:disabled { opacity: 0.4; cursor: not-allowed; }

        .btn-primary {
          background: var(--color-accent);
          color: #0e0e0e;
          border: 1px solid transparent;
        }
        .btn-primary:hover:not(:disabled) { opacity: 0.88; }

        .btn-secondary {
          background: transparent;
          color: var(--color-muted);
          border: 1px solid var(--color-border);
        }
        .btn-secondary:hover:not(:disabled) {
          color: var(--color-text);
          border-color: var(--color-muted);
        }

        .btn-danger {
          background: rgba(224,112,112,0.1);
          color: #e07070;
          border: 1px solid rgba(224,112,112,0.3);
        }
        .btn-danger:hover:not(:disabled) { opacity: 0.8; }

        .btn-ghost {
          background: transparent;
          color: var(--color-muted);
          border: 1px solid transparent;
        }
        .btn-ghost:hover:not(:disabled) { color: var(--color-text); }

        .btn-size-sm { padding: 6px 12px; font-size: 12px; border-radius: 6px; }
        .btn-size-md { padding: 12px 20px; font-size: 14px; }
        .btn-size-lg { padding: 16px 28px; font-size: 15px; border-radius: 10px; }

        .btn-full { width: 100%; }

        .btn-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid currentColor;
          border-top-color: transparent;
          border-radius: 50%;
          animation: btn-spin 0.6s linear infinite;
          flex-shrink: 0;
        }
        @keyframes btn-spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  )
}