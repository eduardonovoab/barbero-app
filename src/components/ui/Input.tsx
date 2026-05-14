import { InputHTMLAttributes } from "react"

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export default function Input({
  label,
  error,
  hint,
  className = "",
  id,
  ...props
}: Props) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-")

  return (
    <>
      <div className="input-grupo">
        {label && (
          <label className="input-label" htmlFor={inputId}>
            {label}
          </label>
        )}
        <input
          id={inputId}
          className={"input-field" + (error ? " input-error" : "") + " " + className}
          {...props}
        />
        {error && <p className="input-error-msg">{error}</p>}
        {hint && !error && <p className="input-hint">{hint}</p>}
      </div>

      <style>{`
        .input-grupo {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .input-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-muted);
        }

        .input-field {
          width: 100%;
          padding: 12px 14px;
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
        .input-field::placeholder { color: var(--color-muted); }
        .input-field:focus { border-color: var(--color-accent); }
        .input-field.input-error { border-color: #e07070; }

        .input-error-msg {
          font-size: 12px;
          color: #e07070;
        }

        .input-hint {
          font-size: 12px;
          color: var(--color-muted);
          font-weight: 300;
        }
      `}</style>
    </>
  )
}