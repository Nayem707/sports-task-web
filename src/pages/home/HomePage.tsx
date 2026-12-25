import { useLocale } from '@/i18n/hooks/useLocale'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { HomeDirector } from './components/HomeDirector'
// import { HomeFeeGuide } from './components/HomeFeeGuide'
import { HomeFunctions } from './components/HomeFunctions'
import { HomeHero } from './components/HomeHero'
import { HomeNotices } from './components/HomeNotices'
import { HomeQuickActions } from './components/HomeQuickActions'
import { HomeRunningEvents } from './components/HomeRunningEvents'

export default function HomePage() {
  const { t } = useLocale()
  useDocumentTitle(`BKSP | ${t('site.name')}`)

  return (
    <>
      <HomeHero />
      <HomeQuickActions />
      <HomeFunctions />
      <HomeDirector />
      {/* <HomeFeeGuide /> */}
      <section className="container-page grid gap-8 py-6 lg:grid-cols-2 bg-gray-50 rounded-2xl p-6 shadow-md">
        <HomeNotices />
        <HomeRunningEvents />
      </section>
    </>
  )
}
