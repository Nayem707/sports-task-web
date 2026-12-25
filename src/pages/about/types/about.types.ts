import type { IconName } from '@/shared/ui/Icon'

export type AboutStat = {
  value: string
  label: string
  icon: IconName
}

export type AboutPillar = {
  title: string
  body: string
  icon: IconName
}

export type AboutProgram = {
  title: string
  body: string
  icon: IconName
}

export type AboutTimelineEntry = {
  year: string
  title: string
  body: string
}
