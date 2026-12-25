import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'
import { Icon, type IconName } from '@/shared/ui/Icon'

const controlClass =
  'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-ink shadow-none min-h-11'

type FieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  icon?: IconName
  children: ReactNode
}

export function FormField({ id, label, hint, error, required, icon, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  return (
    <div className="block">
      <label htmlFor={id} className="inline-flex items-center gap-1.5 font-semibold text-navy">
        {icon ? <Icon name={icon} className="h-4 w-4 text-primary" /> : null}
        {label}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1 text-sm font-semibold text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function describedBy(id: string, hint?: string, error?: string): string | undefined {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined
}

export function TextInput({
  invalid,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      className={cn(controlClass, invalid && 'border-danger', className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}

export function SelectInput({
  invalid,
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <select
      className={cn(controlClass, invalid && 'border-danger', className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}

export function TextArea({
  invalid,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      className={cn(controlClass, 'min-h-28', invalid && 'border-danger', className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}
