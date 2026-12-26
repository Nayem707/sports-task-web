import { useLocale } from '@/i18n/hooks/useLocale'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { IconBadge } from '@/shared/ui/Icon'
import { PageHero } from '@/shared/ui/PageHero'
import { AboutCta } from './components/AboutCta'
import { AboutFacilities } from './components/AboutFacilities'
import { AboutHero } from './components/AboutHero'
import { AboutPillars } from './components/AboutPillars'
import { AboutPrograms } from './components/AboutPrograms'
import { AboutStats } from './components/AboutStats'
import { AboutTimeline } from './components/AboutTimeline'
import { DirectorMessage } from './components/DirectorMessage'
import { aboutPillarIcons, aboutProgramIcons, aboutStatIcons } from './constants/aboutIcons'
import type { AboutPillar, AboutProgram, AboutStat, AboutTimelineEntry } from './types/about.types'

export default function AboutPage() {
  const { t } = useLocale(['about', 'common'])
  useDocumentTitle(`${t('nav.about', { ns: 'common' })} | BKSP`)

  const stats: AboutStat[] = [
    { value: t('stats.established.value'), label: t('stats.established.label'), icon: aboutStatIcons[0] },
    { value: t('stats.sports.value'), label: t('stats.sports.label'), icon: aboutStatIcons[1] },
    { value: t('stats.education.value'), label: t('stats.education.label'), icon: aboutStatIcons[2] },
    { value: t('stats.campus.value'), label: t('stats.campus.label'), icon: aboutStatIcons[3] },
  ]

  const pillars: AboutPillar[] = [
    { title: t('mission.title'), body: t('mission.body'), icon: aboutPillarIcons[0] },
    { title: t('vision.title'), body: t('vision.body'), icon: aboutPillarIcons[1] },
    { title: t('values.title'), body: t('values.body'), icon: aboutPillarIcons[2] },
  ]

  const programs: AboutProgram[] = [
    { title: t('programs.talent.title'), body: t('programs.talent.body'), icon: aboutProgramIcons[0] },
    { title: t('programs.training.title'), body: t('programs.training.body'), icon: aboutProgramIcons[1] },
    { title: t('programs.education.title'), body: t('programs.education.body'), icon: aboutProgramIcons[2] },
    { title: t('programs.courses.title'), body: t('programs.courses.body'), icon: aboutProgramIcons[3] },
  ]

  const timeline: AboutTimelineEntry[] = [
    { year: t('timeline.foundation.year'), title: t('timeline.foundation.title'), body: t('timeline.foundation.body') },
    { year: t('timeline.growth.year'), title: t('timeline.growth.title'), body: t('timeline.growth.body') },
    { year: t('timeline.today.year'), title: t('timeline.today.title'), body: t('timeline.today.body') },
  ]

  const facilities = [
    t('facilities.hostels'),
    t('facilities.grounds'),
    t('facilities.gym'),
    t('facilities.academic'),
    t('facilities.medical'),
    t('facilities.canteen'),
  ]

  return (
    <>
      <PageHero icon={<IconBadge name="about" />} title={t('nav.about', { ns: 'common' })} lead={t('intro')} />
      <div className="container-page py-10">
      <AboutHero
        address={t('site.address', { ns: 'common' })}
        viewEvents={t('viewEvents')}
        studentLogin={t('studentLogin')}
      />
      <AboutStats label={t('factsLabel')} stats={stats} />
      <AboutPillars title={t('pillarsTitle')} pillars={pillars} />
      <AboutPrograms title={t('programsTitle')} programs={programs} />
      <AboutTimeline title={t('historyTitle')} entries={timeline} />
      <AboutFacilities title={t('facilitiesTitle')} facilities={facilities} />
      <DirectorMessage title={t('director.title')} name={t('director.name')} body={t('director.body')} />
      <AboutCta title={t('cta.title')} body={t('cta.body')} apply={t('cta.apply')} contact={t('cta.contact')} />
      </div>
    </>
  )
}
