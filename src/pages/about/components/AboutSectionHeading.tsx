import { Icon, type IconName } from '@/shared/ui/Icon'

export function AboutSectionHeading({ icon, title }: { icon: IconName; title: string }) {
  return (
    <h2 className="flex items-center gap-2 text-xl font-bold text-navy sm:text-2xl">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon name={icon} className="h-5 w-5" aria-hidden="true" />
      </span>
      {title}
    </h2>
  )
}
