import { HTMLAttributes } from "react"

interface Props extends HTMLAttributes<HTMLDivElement> {
  titulo?: string
  accent?: boolean
}

export default function Card({
  titulo,
  accent = false,
  children,
  className = "",
  ...props
}: Props) {
  return (
    <>
      <div
        className={"card-base" + (accent ? " card-accent" : "") + " " + className}
        {...props}
      >
        {titulo && <h2 className="card-titulo">{titulo}</h2>}
        {children}
      </div>

      <style>{`
        .card-base {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 12px;
          padding: 24px;
        }

        .card-accent {
          background: var(--color-accent-dim);
          border-color: rgba(201,169,110,0.25);
        }

        .card-titulo {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-text);
          margin-bottom: 20px;
        }
      `}</style>
    </>
  )
}