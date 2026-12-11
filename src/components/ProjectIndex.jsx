import { memo, useState, useMemo, useEffect, useRef } from 'react'
import { ChevronDown, ArrowUpRight, ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../data/projectsData'
import { getAssetDims } from '../data/assetDimensions'
import { handleSpaClick } from '../utils/navigation'

function useIsDesktopSplit() {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    setMatches(mq.matches)
    const onChange = (e) => setMatches(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  return matches
}

function ProjectIndex({ projects, lang, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [scopeMode, setScopeMode] = useState('all') // 'all' | 'featured'
  const [sortMode, setSortMode] = useState('grouped') // 'grouped' | 'newest' | 'shuffle'
  const [catDrawerOpen, setCatDrawerOpen] = useState(false)
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug || '')
  const [isHoveringList, setIsHoveringList] = useState(false)
  const [shuffleSeed, setShuffleSeed] = useState(0)
  const [stickyPreviewTop, setStickyPreviewTop] = useState(144)

  const isDesktopSplit = useIsDesktopSplit()
  const rowRefs = useRef({})
  const filterBarRef = useRef(null)
  const isHoveringListRef = useRef(false)

  useEffect(() => {
    isHoveringListRef.current = isHoveringList
  }, [isHoveringList])

  // Dynamically align desktop sticky preview cleanly below the filter bar (even when drawer opens)
  useEffect(() => {
    if (!isDesktopSplit) return
    const bar = filterBarRef.current
    if (!bar || typeof ResizeObserver === 'undefined') return
    const updateTop = () => {
      const h = bar.getBoundingClientRect().height
      setStickyPreviewTop(Math.round(64 + h + 20))
    }
    updateTop()
    const ro = new ResizeObserver(updateTop)
    ro.observe(bar)
    return () => ro.disconnect()
  }, [isDesktopSplit])

  // Scope-filtered projects (used both for filtering AND category drawer counts!)
  const scopedProjects = useMemo(() => {
    if (scopeMode === 'featured') {
      return projects.filter((p) => p.featured)
    }
    return projects
  }, [projects, scopeMode])

  const countsByCategory = useMemo(() => {
    const map = { all: scopedProjects.length }
    for (const p of scopedProjects) {
      map[p.category] = (map[p.category] || 0) + 1
    }
    return map
  }, [scopedProjects])

  // Filter & sort projects
  const filtered = useMemo(() => {
    let list =
      selectedCategory === 'all'
        ? [...scopedProjects]
        : scopedProjects.filter((p) => p.category === selectedCategory)

    if (sortMode === 'newest') {
      list.sort(
        (a, b) =>
          (b.sortYear ?? Number.parseInt(b.year, 10) ?? 0) -
          (a.sortYear ?? Number.parseInt(a.year, 10) ?? 0),
      )
    } else if (sortMode === 'shuffle') {
      const copy = [...list]
      let seed = shuffleSeed + 1
      for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280
        const j = seed % (i + 1)
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
      }
      list = copy
    }
    return list
  }, [scopedProjects, selectedCategory, sortMode, shuffleSeed])

  // Group by category when in 'grouped' mode
  const groupedSections = useMemo(() => {
    if (sortMode !== 'grouped') {
      return filtered.length > 0 ? [{ category: null, items: filtered }] : []
    }
    const order = CATEGORIES.filter((c) => c.id !== 'all')
    return order
      .map((cat) => ({
        category: cat,
        items: filtered.filter((p) => p.category === cat.id),
      }))
      .filter((sec) => sec.items.length > 0)
  }, [filtered, sortMode])

  // Keep activeSlug synchronized when filtered list changes
  useEffect(() => {
    if (filtered.length === 0) {
      setActiveSlug('')
    } else if (!filtered.some((p) => p.slug === activeSlug)) {
      setActiveSlug(filtered[0].slug)
    }
  }, [filtered, activeSlug])

  // Zero-thrash IntersectionObserver for scroll-tracking focus on desktop/tablet split
  useEffect(() => {
    if (!isDesktopSplit || filtered.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (isHoveringListRef.current) return
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length === 0) return
        const targetY = window.innerHeight * 0.44
        let best = visible[0]
        let bestDist = Infinity
        for (const entry of visible) {
          const center = entry.boundingClientRect.top + entry.boundingClientRect.height / 2
          const dist = Math.abs(center - targetY)
          if (dist < bestDist) {
            bestDist = dist
            best = entry
          }
        }
        const slug = best.target.getAttribute('data-slug')
        if (slug) {
          setActiveSlug((prev) => (prev === slug ? prev : slug))
        }
      },
      {
        rootMargin: '-36% 0px -48% 0px',
        threshold: 0,
      },
    )

    for (const p of filtered) {
      const el = rowRefs.current[p.slug]
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [filtered, isDesktopSplit])

  const activeProject =
    filtered.length > 0
      ? filtered.find((p) => p.slug === activeSlug) || filtered[0]
      : null
  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory)
  const activeProjectCat = CATEGORIES.find((c) => c.id === activeProject?.category)
  const featuredCount = useMemo(() => projects.filter((p) => p.featured).length, [projects])

  const cycleSort = () => {
    if (sortMode === 'grouped') {
      setSortMode('newest')
    } else if (sortMode === 'newest') {
      setShuffleSeed((s) => s + 1)
      setSortMode('shuffle')
    } else {
      setSortMode('grouped')
    }
  }

  const resetFilters = () => {
    setScopeMode('all')
    setSelectedCategory('all')
    setSortMode('grouped')
    setCatDrawerOpen(false)
  }

  const sortLabel = {
    grouped: { en: 'Category', th: 'ตามหมวดหมู่' },
    newest: { en: 'Newest', th: 'ล่าสุด' },
    shuffle: { en: 'Shuffle', th: 'สุ่ม' },
  }[sortMode][lang]

  const newTabLabel = lang === 'th' ? ' (เปิดในแท็บใหม่)' : ' (opens in new tab)'

  return (
    <section
      id="projects"
      className="scroll-mt-20 px-[var(--gutter)] pb-24 pt-6"
    >
      <h2 className="sr-only">
        {lang === 'th' ? 'รวมโปรเจกต์ทั้งหมด' : 'Projects Index'}
      </h2>

      {/* Sticky Editorial Filter Bar */}
      <div
        ref={filterBarRef}
        className="sticky top-[64px] z-30 bg-[var(--page)] py-2 sm:py-3 border-b border-[var(--line)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[15px] sm:text-[17px]">
            {/* Scope toggle: All vs Picks */}
            <button
              type="button"
              onClick={() => setScopeMode((m) => (m === 'all' ? 'featured' : 'all'))}
              className="inline-flex items-center min-h-[44px] px-1 -mx-1 font-semibold text-[var(--ink)] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>
                {scopeMode === 'all'
                  ? lang === 'th'
                    ? `โปรเจกต์ทั้งหมด (${projects.length})`
                    : `All ${projects.length} Projects`
                  : lang === 'th'
                    ? `โปรเจกต์เด่น (${featuredCount})`
                    : `Picks (${featuredCount})`}
              </span>
            </button>

            <span className="text-[var(--ink-3)]" aria-hidden="true">
              ·
            </span>

            {/* Category dropdown trigger */}
            <button
              type="button"
              onClick={() => setCatDrawerOpen((o) => !o)}
              aria-expanded={catDrawerOpen}
              aria-controls="project-category-drawer"
              className="inline-flex items-center gap-1 min-h-[44px] px-1 font-semibold text-[var(--ink)] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span className="font-normal text-[var(--ink-2)]">
                {lang === 'th' ? 'หมวดหมู่:' : 'Filter:'}
              </span>
              <span>{activeCategoryObj?.label[lang]}</span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--ink-2)] transition-transform duration-200 ${
                  catDrawerOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <span className="text-[var(--ink-3)]" aria-hidden="true">
              ·
            </span>

            {/* Sort toggle */}
            <button
              type="button"
              onClick={cycleSort}
              className="inline-flex items-center gap-1 min-h-[44px] px-1 font-semibold text-[var(--ink)] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span className="font-normal text-[var(--ink-2)]">
                {lang === 'th' ? 'เรียง:' : 'Sort:'}
              </span>
              <span>{sortLabel}</span>
            </button>
          </div>

          <span
            aria-live="polite"
            className="text-sm text-[var(--ink-2)] tabular-nums py-1"
          >
            {lang === 'th'
              ? `แสดง ${filtered.length} โปรเจกต์`
              : `Showing ${filtered.length} ${filtered.length === 1 ? 'project' : 'projects'}`}
          </span>
        </div>

        {/* Expandable Category Drawer (inert & hidden when closed) */}
        <div
          id="project-category-drawer"
          className="drawer-grid"
          data-open={catDrawerOpen ? 'true' : 'false'}
          aria-hidden={!catDrawerOpen}
          inert={!catDrawerOpen ? '' : undefined}
        >
          <div className="drawer-inner">
            <div className="pt-2.5 pb-1.5 flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const countInCat = countsByCategory[cat.id] || 0
                const isSelected = selectedCategory === cat.id
                const isDisabled = countInCat === 0 && !isSelected
                return (
                  <button
                    key={cat.id}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      setSelectedCategory(cat.id)
                      setCatDrawerOpen(false)
                    }}
                    className={`min-h-[40px] rounded-[6px] px-3.5 py-1.5 text-sm sm:text-[15px] transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[var(--ink)] text-white font-semibold cursor-pointer'
                        : isDisabled
                          ? 'text-[var(--ink-3)] opacity-50 cursor-not-allowed'
                          : 'text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-black/[0.04] cursor-pointer'
                    }`}
                  >
                    {cat.label[lang]}{' '}
                    <span
                      className={
                        isSelected
                          ? 'opacity-75 tabular-nums'
                          : 'text-[var(--ink-3)] tabular-nums'
                      }
                    >
                      {countInCat}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout: md+ 2-Column Split (List Left + Sticky 16:10 Preview Right) | Mobile Inline Thumbnail Rows */}
      <div className="mt-6 md:mt-10 flex flex-col md:grid md:grid-cols-12 md:gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Left Column: Categorized Project List */}
        <div
          className="w-full md:col-span-6 index-list"
          data-dimmed={isHoveringList ? 'true' : 'false'}
          onMouseEnter={() => setIsHoveringList(true)}
          onMouseLeave={() => setIsHoveringList(false)}
        >
          {filtered.length === 0 ? (
            <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-6 py-10 text-center">
              <p className="text-base font-medium text-[var(--ink)]">
                {lang === 'th'
                  ? 'ไม่พบโปรเจกต์ที่ตรงกับตัวกรองนี้'
                  : 'No projects match the current filter.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center min-h-[44px] rounded-[8px] bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white hover:opacity-85 transition-opacity cursor-pointer"
              >
                {lang === 'th' ? 'รีเซ็ตตัวกรองทั้งหมด' : 'Reset filters'}
              </button>
            </div>
          ) : (
            groupedSections.map((section, secIdx) => (
              <div
                key={section.category ? section.category.id : 'flat'}
                className={secIdx > 0 ? 'mt-9 pt-7 border-t border-[var(--line)]' : ''}
              >
                {section.category && (
                  <div className="mb-3.5 px-2 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-semibold tracking-wide text-[var(--ink)]">
                        {section.category.label[lang]}
                      </h3>
                      <p className="text-sm text-[var(--ink-2)] mt-0.5">
                        {section.category.description[lang]}
                      </p>
                    </div>
                    <span className="text-sm text-[var(--ink-3)] tabular-nums shrink-0">
                      {section.items.length}
                    </span>
                  </div>
                )}

                <ol className="space-y-2 md:space-y-1">
                  {section.items.map((project) => {
                    const isActive = project.slug === activeProject?.slug
                    const { width, height } = getAssetDims(project.cover, 1280, 800)
                    return (
                      <li
                        key={project.slug}
                        ref={(el) => {
                          rowRefs.current[project.slug] = el
                        }}
                        data-slug={project.slug}
                        data-active={isActive ? 'true' : 'false'}
                        onMouseEnter={() => setActiveSlug(project.slug)}
                        className="index-row rounded-[10px] md:rounded-[8px]"
                      >
                        <a
                          href={`/project/${project.slug}`}
                          onClick={(e) => handleSpaClick(e, () => onSelectProject(project))}
                          onFocus={() => setActiveSlug(project.slug)}
                          className="w-full text-left px-2 py-2.5 flex items-center md:items-baseline gap-3.5 md:gap-2.5 rounded-[10px] md:rounded-[8px] border-l-2 border-transparent hover:bg-black/[0.025] transition-colors"
                        >
                          {/* Mobile-only crisp inline 16:10 thumbnail (zero overlap with sticky filter bar) */}
                          <div className="md:hidden shrink-0 w-24 sm:w-28 aspect-[16/10] rounded-[8px] overflow-hidden bg-[#f4f4f2] border border-[var(--line)]">
                            <img
                              src={project.cover}
                              alt=""
                              width={width}
                              height={height}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="min-w-0 flex-1 flex flex-col md:flex-row md:items-baseline gap-0.5 md:gap-2.5">
                            <span className="name-ink text-base md:text-[17px] lg:text-[18px] text-[var(--ink)] shrink-0">
                              {project.title}
                            </span>
                            <span className="text-sm md:text-[15px] lg:text-base text-[var(--ink-2)] line-clamp-2 md:line-clamp-none md:truncate">
                              “{project.tagline[lang]}”
                            </span>
                            <span className="md:hidden mt-0.5 text-xs text-[var(--ink-3)] tabular-nums">
                              {project.year}
                            </span>
                          </div>
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </div>
            ))
          )}
        </div>

        {/* Right Column: Desktop/Tablet Sticky 16:10 Focus Preview Card (only 1 preview img mounted!) */}
        {isDesktopSplit && activeProject && (
          <aside
            aria-label={
              lang === 'th' ? 'ตัวอย่างโปรเจกต์ที่เลือก' : 'Selected project preview'
            }
            className="hidden md:block md:col-span-6 sticky transition-[top] duration-200"
            style={{ top: `${stickyPreviewTop}px` }}
          >
            <div className="max-w-[760px] ml-auto">
              <a
                href={`/project/${activeProject.slug}`}
                onClick={(e) => handleSpaClick(e, () => onSelectProject(activeProject))}
                aria-label={
                  lang === 'th'
                    ? `เปิดดูรายละเอียดโปรเจกต์ ${activeProject.title}`
                    : `Open ${activeProject.title} project details`
                }
                className="block w-full portfolio-frame group active:scale-[0.985] transition-transform duration-150"
              >
                <img
                  key={activeProject.slug}
                  src={activeProject.cover}
                  alt=""
                  width={getAssetDims(activeProject.cover, 1280, 800).width}
                  height={getAssetDims(activeProject.cover, 1280, 800).height}
                  decoding="async"
                  className="h-full w-full object-cover animate-focus-in"
                />
              </a>

              {/* Focus Caption Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-base lg:text-[17px]">
                <a
                  href={`/project/${activeProject.slug}`}
                  onClick={(e) => handleSpaClick(e, () => onSelectProject(activeProject))}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors"
                >
                  <span>{lang === 'th' ? 'ดูรายละเอียด' : 'Explore'}</span>
                  <strong className="font-semibold text-[var(--ink)]">
                    {activeProject.title}
                  </strong>
                  <ArrowRight className="h-4 w-4 text-[var(--ink)]" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-4 shrink-0">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[44px] underline underline-offset-4 text-[var(--ink)] hover:opacity-70 transition-opacity"
                    >
                      <span>{lang === 'th' ? 'เปิดเว็บไซต์' : 'Visit Website'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">{newTabLabel}</span>
                    </a>
                  )}
                  {!activeProject.liveUrl && activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[44px] underline underline-offset-4 text-[var(--ink)] hover:opacity-70 transition-opacity"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">{newTabLabel}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Project Category, Explanation & Stack */}
              <p className="mt-2 text-[15px] lg:text-base leading-relaxed text-[var(--ink-2)] line-clamp-2">
                {activeProject.description[lang]}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--ink-3)]">
                <span className="font-medium text-[var(--ink-2)]">
                  {activeProjectCat?.label[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeProject.year}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.tech.slice(0, 4).join(', ')}</span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </section>
  )
}

export default memo(ProjectIndex)
