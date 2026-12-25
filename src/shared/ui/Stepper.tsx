import { Icon, type IconName } from '@/shared/ui/Icon'

export function Stepper({
  steps,
  current,
  icons,
}: {
  steps: string[]
  current: number
  icons?: IconName[]
}) {
  return (
    <ol className="mb-6 grid gap-2 sm:grid-cols-3">
      {steps.map((step, index) => {
        const state = index === current ? 'current' : index < current ? 'done' : 'todo'
        return (
          <li
            key={step}
            aria-current={state === 'current' ? 'step' : undefined}
            className={`rounded-lg border px-3 py-2 text-sm font-semibold ${
              state === 'current'
                ? 'border-primary bg-primary-soft text-primary'
                : state === 'done'
                  ? 'border-success/30 bg-success-soft text-success'
                  : 'border-line bg-white text-muted'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {icons?.[index] ? <Icon name={icons[index]} className="h-4 w-4" /> : null}
              {index + 1}. {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
