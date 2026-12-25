import { useEffect, useRef } from 'react'

type Props = {
  title: string
  errors: Array<{ id: string; message: string }>
}

export function ErrorSummary({ title, errors }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (errors.length > 0) ref.current?.focus()
  }, [errors])

  if (errors.length === 0) return null

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      aria-labelledby="error-summary-title"
      className="rounded-xl border border-danger bg-danger-soft p-4"
    >
      <h2 id="error-summary-title" className="text-lg font-bold text-danger">
        {title}
      </h2>
      <ul className="mt-2 list-disc pl-5">
        {errors.map((error) => (
          <li key={error.id}>
            <a href={`#${error.id}`} className="text-danger underline">
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
