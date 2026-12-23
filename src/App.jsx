import { MotionConfig } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import ExperienceSection from './components/ExperienceSection'
import FooterBar from './components/FooterBar'
import HeaderBar from './components/HeaderBar'
import HeroSection from './components/HeroSection'
import ProjectsSection from './components/ProjectsSection'
import ServicesSection from './components/ServicesSection'
import SkillsSection from './components/SkillsSection'
import ValueProposition from './components/ValueProposition'
import { useTheme } from './hooks/useTheme'

function App() {
  const { t } = useTranslation()
  const { isDark, setTheme } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#projects"
        className="sr-only z-[60] rounded-full bg-deep px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('skip')}
      </a>
      <HeaderBar isDark={isDark} onThemeChange={(next) => setTheme(next ? 'dark' : 'light')} />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ValueProposition />
      </main>
      <FooterBar />
    </MotionConfig>
  )
}

export default App
