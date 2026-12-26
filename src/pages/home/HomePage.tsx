import { useLocale } from '@/i18n/hooks/useLocale'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { HomeAbout } from './components/HomeAbout'
import { HomeAchievements } from './components/HomeAchievements'
import { HomeAdmission } from './components/HomeAdmission'
import { HomeContact } from './components/HomeContact'
import { HomeEvents } from './components/HomeEvents'
import { HomeFacilities } from './components/HomeFacilities'
import { HomeGallery } from './components/HomeGallery'
import { HomeHero } from './components/HomeHero'
import { HomeNews } from './components/HomeNews'
import { HomeQuickActions } from './components/HomeQuickActions'
import { HomeSports } from './components/HomeSports'

export default function HomePage() {
  const { t } = useLocale()
  useDocumentTitle(`BKSP | ${t('site.name')}`)

  return (
    <>
      <HomeHero />
      <HomeQuickActions />
      <HomeAbout />
      <HomeSports />
      <HomeAdmission />
      <HomeEvents />
      <HomeAchievements />
      <HomeFacilities />
      <HomeNews />
      <HomeGallery />
      <HomeContact />
    </>
  )
}
