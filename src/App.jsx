import {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
  lazy,
  Suspense,
} from 'react'
import { Copy, Check } from 'lucide-react'
import { PROFILE, PROJECTS, INSTITUTIONS, LINKEDIN_POSTS } from './data/projectsData'
import { getAssetDims } from './data/assetDimensions'
import { handleSpaClick } from './utils/navigation'
import WaveWordmark from './components/WaveWordmark'
import ConcaveRing from './components/ConcaveRing'
import ProjectIndex from './components/ProjectIndex'
import LinkedInPosts from './components/LinkedInPosts'
import NotFound from './components/NotFound'

const ProjectDetail = lazy(() => import('./components/ProjectDetail'))
const AboutPage = lazy(() => import('./components/AboutPage'))
const Lightbox = lazy(() => import('./components/Lightbox'))

function parsePathRoute(pathname = window.location.pathname) {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/'
  if (normalized === '/' || normalized === '/index.html') {
    return { view: 'home', slug: null }
  }
  const lower = normalized.toLowerCase()
  if (lower === '/about') {
    return { view: 'about', slug: null }
  }
  if (lower.startsWith('/project/')) {
    const slug = normalized.slice('/project/'.length).trim().toLowerCase()
    const match = PROJECTS.find((p) => p.slug.toLowerCase() === slug)
    if (match) {
      return { view: 'project', slug: match.slug }
    }
    return { view: 'notfound', slug: null }
  }
  return { view: 'notfound', slug: null }
}

function resolveInitialRoute() {
  const pathname = window.location.pathname || '/'
  const hash = window.location.hash || ''
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'

  // One-time legacy hash redirect so previously shared #about and #project/<slug> URLs keep working
  if (normalizedPath === '/' && hash) {
    const lowerHash = hash.toLowerCase().replace(/\/+$/, '')
    if (lowerHash === '#about') {
      window.history.replaceState(null, '', '/about')
      return { view: 'about', slug: null }
    }
    if (lowerHash.startsWith('#project/')) {
      const slug = hash.slice('#project/'.length).replace(/\/+$/, '').trim().toLowerCase()
      const match = PROJECTS.find((p) => p.slug.toLowerCase() === slug)
      if (match) {
        window.history.replaceState(null, '', `/project/${match.slug}`)
        return { view: 'project', slug: match.slug }
      }
      window.history.replaceState(null, '', `/project/${slug}`)
      return { view: 'notfound', slug: null }
    }
  }

  return parsePathRoute(pathname)
}

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem('lang')
    if (saved === 'th' || saved === 'en') return saved
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'en'
}

function RouteFallback() {
  return (
    <div
      className="mx-auto max-w-[1160px] px-[var(--gutter)] py-20 text-sm text-[var(--ink-3)]"
      aria-busy="true"
    >
      Loading…
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang)
  const [route, setRoute] = useState(resolveInitialRoute)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [ringZoomed, setRingZoomed] = useState(false)
  const [copyState, setCopyState] = useState(null) // { field: 'email' | 'phone', ok: boolean }

  const [lightboxItems, setLightboxItems] = useState([])
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const homeScrollYRef = useRef(0)
  const shouldRestoreScrollRef = useRef(false)
  const prevViewRef = useRef(route.view)
  const copyTimerRef = useRef(null)

  // Persist & sync <html lang>
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('lang', lang)
    } catch {
      // Ignore storage errors
    }
  }, [lang])

  // Clean up clipboard feedback timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  // Browser Back/Forward & legacy hashchange listener
  useEffect(() => {
    const onPopState = () => {
      const next = resolveInitialRoute()
      if (next.view === 'home' && prevViewRef.current !== 'home') {
        shouldRestoreScrollRef.current = true
      }
      setRoute(next)
      setRingZoomed(false)
    }

    const onHashChange = () => {
      const hash = (window.location.hash || '').toLowerCase()
      if (hash === '#about' || hash.startsWith('#project/')) {
        const next = resolveInitialRoute()
        setRoute(next)
        setRingZoomed(false)
      }
    }

    window.addEventListener('popstate', onPopState)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  // Scroll restoration when returning to Home vs resetting scroll on subpages
  useLayoutEffect(() => {
    const prevView = prevViewRef.current
    prevViewRef.current = route.view

    if (route.view === 'home' && shouldRestoreScrollRef.current) {
      shouldRestoreScrollRef.current = false
      window.scrollTo({ top: homeScrollYRef.current, behavior: 'instant' })
    } else if (route.view !== 'home' && prevView !== route.view) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [route.view])

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 110)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goHomeTop = useCallback(() => {
    shouldRestoreScrollRef.current = false
    const alreadyHome = window.location.pathname === '/' && route.view === 'home'
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/')
    }
    setRoute({ view: 'home', slug: null })
    setRingZoomed(false)
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    window.scrollTo({
      top: 0,
      behavior: alreadyHome && !prefersReduced ? 'smooth' : 'instant',
    })
  }, [route.view])

  const goHomeBack = useCallback(() => {
    shouldRestoreScrollRef.current = true
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/')
    }
    setRoute({ view: 'home', slug: null })
    setRingZoomed(false)
  }, [])

  const goAbout = useCallback(() => {
    if (route.view === 'home') {
      homeScrollYRef.current = window.scrollY
    }
    if (window.location.pathname !== '/about') {
      window.history.pushState(null, '', '/about')
    }
    setRoute({ view: 'about', slug: null })
    setRingZoomed(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route.view])

  const openProject = useCallback(
    (project) => {
      if (route.view === 'home') {
        homeScrollYRef.current = window.scrollY
      }
      const nextPath = `/project/${project.slug}`
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath)
      }
      setRoute({ view: 'project', slug: project.slug })
      setRingZoomed(false)
    },
    [route.view],
  )

  const openLightbox = useCallback((items, index = 0) => {
    setLightboxItems(items)
    setLightboxIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const handleCopy = useCallback(async (text, field) => {
    let copied = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        copied = true
      }
    } catch {
      copied = false
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.top = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        copied = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        copied = false
      }
    }

    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current)
    }
    setCopyState({ field, ok: copied })
    copyTimerRef.current = setTimeout(() => {
      setCopyState(null)
      copyTimerRef.current = null
    }, 2200)
  }, [])

  const currentProjectIdx =
    route.view === 'project' ? PROJECTS.findIndex((p) => p.slug === route.slug) : -1
  const currentProject = currentProjectIdx >= 0 ? PROJECTS[currentProjectIdx] : null
  const nextProject =
    currentProjectIdx >= 0 ? PROJECTS[(currentProjectIdx + 1) % PROJECTS.length] : null

  // Sync localized document.title & canonical URL on route or language change
  useEffect(() => {
    let title =
      lang === 'th'
        ? 'สิรวิชญ์ อิงควัชรกุล (Sirawich) — พอร์ตโฟลิโอ | sirawich.com'
        : 'Sirawich Ingkawatcharakul (สิรวิชญ์ อิงควัชรกุล) — Portfolio'
    let canonicalHref = 'https://sirawich.com/'

    if (route.view === 'about') {
      title =
        lang === 'th'
          ? 'เกี่ยวกับ สิรวิชญ์ อิงควัชรกุล — ประสบการณ์และการศึกษา | sirawich.com'
          : 'About Sirawich Ingkawatcharakul — Experience & Education | sirawich.com'
      canonicalHref = 'https://sirawich.com/about'
    } else if (route.view === 'project' && currentProject) {
      title =
        lang === 'th'
          ? `${currentProject.title} — สิรวิชญ์ อิงควัชรกุล | sirawich.com`
          : `${currentProject.title} — Sirawich Ingkawatcharakul | sirawich.com`
      canonicalHref = `https://sirawich.com/project/${currentProject.slug}`
    } else if (route.view === 'notfound') {
      title =
        lang === 'th'
          ? 'ไม่พบหน้าที่ต้องการ (404) — sirawich.com'
          : 'Page Not Found (404) — sirawich.com'
      canonicalHref = null
    }

    document.title = title

    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl && canonicalHref) {
      canonicalEl.setAttribute('href', canonicalHref)
    }
  }, [route.view, currentProject, lang])

  const showDockedWordmark = route.view !== 'home' || scrolledPastHero
  const isLightboxOpen = lightboxIndex !== null
  const newTabLabel = lang === 'th' ? ' (เปิดในแท็บใหม่)' : ' (opens in new tab)'

  const copyLiveMessage = copyState
    ? copyState.ok
      ? copyState.field === 'email'
        ? lang === 'th'
          ? 'คัดลอกอีเมลไปยังคลิปบอร์ดแล้ว'
          : 'Email copied to clipboard'
        : lang === 'th'
          ? 'คัดลอกเบอร์โทรศัพท์ไปยังคลิปบอร์ดแล้ว'
          : 'Phone number copied to clipboard'
      : lang === 'th'
        ? 'ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง'
        : 'Copy failed; please copy manually'
    : ''

  return (
    <div className="min-h-screen flex flex-col bg-[var(--page)] text-[var(--ink)]">
      {/* Skip to main content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[var(--ink)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        {lang === 'th' ? 'ข้ามไปยังเนื้อหาหลัก' : 'Skip to content'}
      </a>

      {/* Top Sticky Minimal Bar */}
      <header className="sticky top-0 z-40 h-[64px] bg-[var(--page)]">
        <nav
          aria-label={lang === 'th' ? 'เมนูหลัก' : 'Primary'}
          className="relative h-full w-full px-[var(--gutter)] flex items-center justify-between"
        >
          {/* Left slot (keeps wordmark centered on desktop) */}
          <div className="hidden sm:flex items-center gap-4 text-[15px] font-medium text-[var(--ink-2)]">
            {route.view === 'home' && (
              <a
                href="#projects"
                className="inline-flex items-center min-h-[44px] px-1 hover:text-[var(--ink)] transition-colors"
              >
                {lang === 'th' ? 'รวมโปรเจกต์' : 'Index'}
              </a>
            )}
          </div>

          {/* Center Docked Wordmark (hidden from Tab & AT when invisible at top of Home) */}
          <a
            href="/"
            onClick={(e) => handleSpaClick(e, goHomeTop)}
            tabIndex={showDockedWordmark ? 0 : -1}
            aria-hidden={!showDockedWordmark}
            aria-label={lang === 'th' ? 'กลับไปด้านบนหน้าแรก sirawich.com' : 'Go to top of sirawich.com'}
            className={`sm:absolute sm:left-1/2 sm:-translate-x-1/2 inline-flex items-center min-h-[44px] transition-opacity duration-200 ${
              showDockedWordmark
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            }`}
          >
            <WaveWordmark
              text={PROFILE.wordmark}
              subtle
              decorative
              className="text-[20px] sm:text-[22px] text-[var(--ink)]"
            />
          </a>

          {/* Right Quiet Links (all >= 44px touch targets on mobile) */}
          <div className="ml-auto flex items-center gap-2 sm:gap-5 text-[15px] font-medium text-[var(--ink-2)]">
            <a
              href="/about"
              onClick={(e) => handleSpaClick(e, goAbout)}
              aria-current={route.view === 'about' ? 'page' : undefined}
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] sm:min-w-0 px-1.5 hover:text-[var(--ink)] transition-colors ${
                route.view === 'about' ? 'text-[var(--ink)] font-semibold' : ''
              }`}
            >
              {lang === 'th' ? 'เกี่ยวกับผม' : 'About'}
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] sm:min-w-0 px-1.5 hover:text-[var(--ink)] transition-colors"
            >
              <span>{lang === 'th' ? 'เรซูเม่' : 'Resume'}</span>
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'th' : 'en'))}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] sm:min-w-0 px-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer tabular-nums"
              aria-label={lang === 'en' ? 'Switch language to Thai' : 'สลับภาษาเป็นภาษาอังกฤษ'}
            >
              {lang === 'en' ? 'ไทย' : 'EN'}
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content Router */}
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {route.view === 'project' && currentProject ? (
          <Suspense fallback={<RouteFallback />}>
            <ProjectDetail
              project={currentProject}
              nextProject={nextProject}
              lang={lang}
              onBack={goHomeBack}
              onSelectProject={openProject}
              onOpenLightbox={openLightbox}
            />
          </Suspense>
        ) : route.view === 'about' ? (
          <Suspense fallback={<RouteFallback />}>
            <AboutPage lang={lang} onBack={goHomeBack} onOpenLightbox={openLightbox} />
          </Suspense>
        ) : route.view === 'notfound' ? (
          <NotFound lang={lang} onBackHome={goHomeTop} onGoAbout={goAbout} />
        ) : (
          <>
            {/* HERO: Oversized Wave Wordmark + On-Demand 3D Concave Cylindrical Ring */}
            <div className="pt-2 sm:pt-4 pb-6">
              <div
                className={`text-center px-4 mb-2 sm:mb-4 transition-opacity duration-300 ${
                  ringZoomed ? 'opacity-20' : 'opacity-100'
                }`}
              >
                <h1 style={{ fontSize: 'var(--hero)' }} className="leading-none">
                  <span className="sr-only">
                    {lang === 'th'
                      ? `${PROFILE.fullNameTh} (${PROFILE.fullName}) — พอร์ตโฟลิโอนวัตกรรมดิจิทัล`
                      : `${PROFILE.fullName} (${PROFILE.fullNameTh}) — Digital Innovation Portfolio`}
                  </span>
                  <WaveWordmark text={PROFILE.wordmark} decorative />
                </h1>
              </div>

              <ConcaveRing
                projects={PROJECTS}
                lang={lang}
                onSelectProject={openProject}
                onZoomChange={setRingZoomed}
                disabled={isLightboxOpen}
              />
            </div>

            {/* MANIFESTO SECTION */}
            <section className="mx-auto max-w-[780px] px-[var(--gutter)] pt-8 sm:pt-16 pb-14 sm:pb-24 text-center">
              <div
                className="font-light tracking-[-0.02em] leading-[1.28] text-[var(--ink)] space-y-5"
                style={{ fontSize: 'clamp(23px, 3.1vw, 36px)' }}
              >
                {lang === 'en' ? (
                  <>
                    <p>
                      {PROJECTS.length} projects across AI automation, health-tech, and web apps —
                      built by Sirawich Ingkawatcharakul.
                    </p>
                    <p>
                      Freshly graduated from Chiang Mai University (ICDI) and joining the SCB
                      Internship Program in Software QA Management (Jan–Apr 2027).
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      {PROJECTS.length} โปรเจกต์ด้าน AI Automation, Health-Tech และเว็บแอปพลิเคชัน —
                      สร้างโดย สิรวิชญ์ อิงควัชรกุล
                    </p>
                    <p>
                      สำเร็จการศึกษาจากมหาวิทยาลัยเชียงใหม่ (ICDI) และเข้าร่วมโครงการ SCB
                      Internship Program ฝ่าย Software QA Management (ม.ค.–เม.ย. 2027)
                    </p>
                  </>
                )}
              </div>

              {/* Manifesto Underlined Links (44px touch targets) */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-base sm:text-lg text-[var(--ink)]">
                <a
                  href="/about"
                  onClick={(e) => handleSpaClick(e, goAbout)}
                  className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:opacity-65 transition-opacity"
                >
                  {lang === 'th' ? 'ประวัติ ประสบการณ์ และใบรับรอง →' : 'About & experience →'}
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:opacity-65 transition-opacity"
                >
                  <span>GitHub ↗</span>
                  <span className="sr-only">{newTabLabel}</span>
                </a>
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:opacity-65 transition-opacity"
                >
                  <span>{lang === 'th' ? 'เปิดเรซูเม่ PDF ↗' : 'Resume PDF ↗'}</span>
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              </div>
            </section>

            {/* Quiet Real Institution Logos Strip (5th item centers cleanly on 2-col mobile) */}
            <section
              aria-label={lang === 'th' ? 'สถาบันและองค์กรที่เกี่ยวข้อง' : 'Affiliations and education'}
              className="mx-auto max-w-[1080px] px-[var(--gutter)] pb-14 sm:pb-20"
            >
              <div className="pt-9 border-t border-[var(--line)]">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-8 items-start justify-items-center">
                  {INSTITUTIONS.map((inst) => {
                    const dims = getAssetDims(inst.logo, 160, 60)
                    return (
                      <a
                        key={inst.id}
                        href="/about"
                        onClick={(e) => handleSpaClick(e, goAbout)}
                        title={`${inst.name[lang]} — ${inst.role[lang]}`}
                        className="last:col-span-2 sm:last:col-span-1 flex flex-col items-center text-center gap-2.5 opacity-90 hover:opacity-100 transition-opacity"
                      >
                        <div className="h-12 flex items-center justify-center">
                          <img
                            src={inst.logo}
                            alt=""
                            width={dims.width}
                            height={dims.height}
                            loading="lazy"
                            decoding="async"
                            className={`${inst.logoClass} w-auto max-w-[145px] object-contain`}
                          />
                        </div>
                        <span className="text-sm font-medium text-[var(--ink)] leading-snug">
                          {inst.name[lang]}
                        </span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </section>

            {/* BOTTOM SECTION: Categorized Overview of EVERY Project */}
            <ProjectIndex
              projects={PROJECTS}
              lang={lang}
              onSelectProject={openProject}
            />

            {/* LINKEDIN POSTS SECTION (Shared Component) */}
            <LinkedInPosts
              posts={LINKEDIN_POSTS}
              lang={lang}
              onOpenLightbox={openLightbox}
              variant="home"
            />
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="overflow-hidden pt-20 sm:pt-32">
        <div className="mx-auto max-w-[var(--measure)] px-[var(--gutter)] text-[15px] sm:text-base text-[var(--ink-2)] space-y-5">
          <p className="text-[var(--ink)] font-medium">
            {lang === 'th'
              ? `${PROFILE.fullNameTh} (${PROFILE.nicknameTh}) · ${PROFILE.location.th}`
              : `${PROFILE.fullName} (${PROFILE.nickname}) · ${PROFILE.location.en}`}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="/about"
              onClick={(e) => handleSpaClick(e, goAbout)}
              className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              {lang === 'th' ? 'เกี่ยวกับผม & ประสบการณ์' : 'About & Experience'}
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <span>{lang === 'th' ? 'เรซูเม่ PDF' : 'Resume PDF'}</span>
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <span>GitHub</span>
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <span>LinkedIn</span>
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <a
              href={PROFILE.facebook}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <span>Facebook ({PROFILE.facebookName})</span>
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer"
            >
              {copyState?.field === 'email' && copyState.ok ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'th' ? 'คัดลอกอีเมลแล้ว' : 'Email copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {copyState?.field === 'email' && !copyState.ok
                      ? lang === 'th'
                        ? 'คัดลอกไม่สำเร็จ'
                        : 'Copy failed'
                      : PROFILE.email}
                  </span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, 'phone')}
              className="inline-flex items-center gap-1.5 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer tabular-nums"
            >
              {copyState?.field === 'phone' && copyState.ok ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'th' ? 'คัดลอกเบอร์แล้ว' : 'Phone copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {copyState?.field === 'phone' && !copyState.ok
                      ? lang === 'th'
                        ? 'คัดลอกไม่สำเร็จ'
                        : 'Copy failed'
                      : PROFILE.phone}
                  </span>
                </>
              )}
            </button>
          </div>

          <span role="status" aria-live="polite" className="sr-only">
            {copyLiveMessage}
          </span>

          <p>
            {lang === 'th' ? (
              <>
                พัฒนาโดย{' '}
                <strong className="font-semibold text-[var(--ink)]">{PROFILE.fullNameTh}</strong>
              </>
            ) : (
              <>
                Made by{' '}
                <strong className="font-semibold text-[var(--ink)]">{PROFILE.fullName}</strong>.
              </>
            )}
          </p>
        </div>

        {/* Bottom Cropped Oversized Wordmark */}
        <div className="no-print mt-14 sm:mt-20 text-center leading-none overflow-hidden">
          <a
            href="/"
            onClick={(e) => handleSpaClick(e, goHomeTop)}
            aria-label={lang === 'th' ? 'เลื่อนขึ้นด้านบน' : 'Scroll to top'}
            className="inline-block -mb-[0.17em]"
            style={{ fontSize: 'clamp(46px, 12.6vw, 215px)' }}
          >
            <WaveWordmark text={PROFILE.wordmark} decorative />
          </a>
        </div>
      </footer>

      {/* Lazy-Loaded Lightbox (only fetched when opened) */}
      {isLightboxOpen && (
        <Suspense fallback={null}>
          <Lightbox
            items={lightboxItems}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onNavigate={setLightboxIndex}
            lang={lang}
          />
        </Suspense>
      )}
    </div>
  )
}
