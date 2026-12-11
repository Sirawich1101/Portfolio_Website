import { useState, useEffect } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Globe,
  Smartphone,
  ZoomIn,
  QrCode,
  X,
} from 'lucide-react'
import { CATEGORIES } from '../data/projectsData'
import { getAssetDims } from '../data/assetDimensions'
import { handleSpaClick } from '../utils/navigation'

export default function ProjectDetail({
  project,
  nextProject,
  lang,
  onBack,
  onSelectProject,
  onOpenLightbox,
}) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0)
  const [showQr, setShowQr] = useState(false)

  useEffect(() => {
    setActiveMediaIdx(0)
    setShowQr(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [project.slug])

  const cat = CATEGORIES.find((c) => c.id === project.category)
  const gallery = project.gallery?.length
    ? project.gallery
    : [{ src: project.cover, caption: { en: project.title, th: project.title } }]
  const activeMedia = gallery[activeMediaIdx] || gallery[0]
  const activeMediaDims = getAssetDims(activeMedia.src, 1280, 800)
  const newTabLabel = lang === 'th' ? ' (เปิดในแท็บใหม่)' : ' (opens in new tab)'

  return (
    <article className="mx-auto max-w-[1320px] px-[var(--gutter)] pt-6 md:pt-14 pb-24">
      {/* Back link (restores Home scroll position) */}
      <a
        href="/"
        onClick={(e) => handleSpaClick(e, onBack)}
        className="no-print inline-flex items-center gap-1.5 min-h-[44px] text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors mb-6 md:mb-8"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{lang === 'th' ? 'กลับไปหน้าโปรเจกต์ทั้งหมด' : 'All projects'}</span>
      </a>

      {/* 2-Column Split: Media first on < lg, Editorial Left + Sticky Media Right on lg+ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[72px] items-start">
        {/* Left on Desktop / Second on Mobile: Editorial Wiki Column */}
        <div className="order-last lg:order-first max-w-[660px]">
          <h1
            className="font-light tracking-[-0.03em] leading-[1.06] text-[var(--ink)]"
            style={{ fontSize: 'var(--title)' }}
          >
            {project.title}
            {cat?.shortLabel && (
              <span className="block sm:inline text-[var(--ink-2)] font-light sm:ml-2 text-[0.55em]">
                {cat.shortLabel[lang]}
              </span>
            )}
          </h1>

          {/* Organization logo & metadata (clean wrapping without dangling middot) */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-[var(--ink-2)]">
            {project.orgLogo && (
              <img
                src={project.orgLogo}
                alt={project.orgName || project.title}
                width={getAssetDims(project.orgLogo, 120, 40).width}
                height={getAssetDims(project.orgLogo, 120, 40).height}
                decoding="async"
                className="h-7 w-auto object-contain"
              />
            )}
            <span>{project.role[lang]}</span>
            <span className="rounded bg-black/[0.05] px-2 py-0.5 text-xs font-medium text-[var(--ink-2)] tabular-nums">
              {project.year}
            </span>
          </div>

          {project.award && (
            <p className="mt-3 text-[15px] font-medium text-[var(--ink)]">
              {project.award[lang]}
            </p>
          )}

          {/* Main Explanation */}
          <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-[var(--ink)]">
            {project.description[lang]}
          </p>

          {/* Metrics (if available) */}
          {project.metrics && (
            <section aria-label={lang === 'th' ? 'ตัวชี้วัดผลลัพธ์' : 'Key metrics'}>
              <h2 className="sr-only">{lang === 'th' ? 'ตัวชี้วัดผลลัพธ์' : 'Key Metrics'}</h2>
              <div className="mt-7 grid grid-cols-3 border-y border-[var(--line)] py-4 gap-4">
                {project.metrics.map((m) => (
                  <div key={`${m.value}-${m.label.en}`}>
                    <div className="text-2xl sm:text-[28px] font-medium text-[var(--ink)] tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-sm text-[var(--ink-2)]">{m.label[lang]}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Before / After (if available) */}
          {project.beforeAfter && (
            <section className="mt-7 border-y border-[var(--line)] py-5">
              <h2 className="sr-only">
                {lang === 'th' ? 'เปรียบเทียบก่อนและหลัง' : 'Before and After'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink-2)] mb-1">
                    {lang === 'th' ? 'ระบบเดิม (Before)' : 'Before'}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
                    {project.beforeAfter.before[lang]}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink)] mb-1">
                    {lang === 'th' ? 'ระบบใหม่ (After)' : 'After'}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                    {project.beforeAfter.after[lang]}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Highlights */}
          {project.highlights && (
            <section className="mt-6">
              <h2 className="sr-only">
                {lang === 'th' ? 'จุดเด่นของโปรเจกต์' : 'Highlights'}
              </h2>
              <ul className="space-y-2.5 text-[15px] sm:text-base leading-relaxed text-[var(--ink-2)]">
                {project.highlights[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[var(--ink)] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tech Stack */}
          <p className="mt-6 text-[15px] text-[var(--ink-2)]">
            <span className="text-[var(--ink)] font-medium">
              {lang === 'th' ? 'เทคโนโลยีที่ใช้: ' : 'Stack: '}
            </span>
            {project.tech.join(', ')}
          </p>

          {/* Sources row */}
          {(project.liveUrl || project.testflightUrl || project.githubUrl) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-[var(--ink-2)]">
              <span>{lang === 'th' ? 'ลิงก์:' : 'Sources:'}</span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
                >
                  <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              )}
              {project.testflightUrl && (
                <a
                  href={project.testflightUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
                >
                  <span>iOS TestFlight</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              )}
            </div>
          )}

          {/* Next Project Navigation */}
          {nextProject && (
            <nav
              aria-label={lang === 'th' ? 'โปรเจกต์ถัดไป' : 'Next project'}
              className="no-print mt-14 pt-6 border-t border-[var(--line)]"
            >
              <h2 className="text-xs font-normal text-[var(--ink-2)] mb-1">
                {lang === 'th' ? 'โปรเจกต์ถัดไป' : 'Next'}
              </h2>
              <a
                href={`/project/${nextProject.slug}`}
                onClick={(e) => handleSpaClick(e, () => onSelectProject(nextProject))}
                className="inline-block text-left font-light hover:font-normal tracking-[-0.025em] text-[var(--ink)] transition-all duration-150"
                style={{ fontSize: 'var(--title)' }}
              >
                {nextProject.title}
              </a>
            </nav>
          )}
        </div>

        {/* Right on Desktop / First on Mobile: Sticky Media & Actions Column */}
        <div className="order-first lg:order-last lg:sticky lg:top-24">
          {/* Primary 16:10 clickable screenshot */}
          <button
            type="button"
            onClick={() => onOpenLightbox(gallery, activeMediaIdx)}
            aria-label={
              lang === 'th'
                ? `ขยายภาพเต็มจอ: ${activeMedia.caption?.[lang] || project.title}`
                : `Inspect fullscreen: ${activeMedia.caption?.[lang] || project.title}`
            }
            className="block w-full portfolio-frame cursor-zoom-in active:scale-[0.98] transition-transform duration-150"
          >
            <img
              key={activeMedia.src}
              src={activeMedia.src}
              alt={activeMedia.caption?.[lang] || project.title}
              width={activeMediaDims.width}
              height={activeMediaDims.height}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-contain bg-[#f4f4f2] animate-focus-in"
            />
          </button>

          {activeMedia.caption && (
            <p className="mt-2.5 text-sm text-[var(--ink-2)]">
              {activeMedia.caption[lang]}
            </p>
          )}

          {/* Circular Icon Actions (44x44px touch targets + explicit aria-labels) */}
          <div className="no-print mt-3 flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  lang === 'th'
                    ? `เปิดเว็บไซต์จริงของ ${project.title}${newTabLabel}`
                    : `Visit live website for ${project.title}${newTabLabel}`
                }
                title={lang === 'th' ? 'เปิดเว็บไซต์จริง' : 'Visit Live Website'}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--line)] transition-colors"
              >
                <Globe className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  lang === 'th'
                    ? `ดูโค้ดบน GitHub ของ ${project.title}${newTabLabel}`
                    : `View ${project.title} GitHub repository${newTabLabel}`
                }
                title={lang === 'th' ? 'GitHub Repository' : 'GitHub Repository'}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--line)] transition-colors"
              >
                <Github className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            )}
            {project.testflightUrl && (
              <a
                href={project.testflightUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  lang === 'th'
                    ? `เปิด iOS TestFlight ของ ${project.title}${newTabLabel}`
                    : `Open ${project.title} on iOS TestFlight${newTabLabel}`
                }
                title="iOS TestFlight"
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--line)] transition-colors"
              >
                <Smartphone className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenLightbox(gallery, activeMediaIdx)}
              aria-label={lang === 'th' ? 'ขยายภาพเต็มจอ' : 'Inspect fullscreen'}
              title={lang === 'th' ? 'ขยายภาพเต็มจอ' : 'Inspect Fullscreen'}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--line)] transition-colors cursor-pointer"
            >
              <ZoomIn className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
            {project.qrCodes && (
              <button
                type="button"
                onClick={() => setShowQr((v) => !v)}
                aria-expanded={showQr}
                aria-label={lang === 'th' ? 'แสดงคิวอาร์โค้ด' : 'Toggle QR codes'}
                title={lang === 'th' ? 'คิวอาร์โค้ด' : 'QR Codes'}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--line)] transition-colors cursor-pointer"
              >
                <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Inline QR drawer if ScanalyzeApp */}
          {showQr && project.qrCodes && (
            <div className="mt-4 rounded-[12px] border border-[var(--line)] bg-white p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[var(--ink)]">
                  {lang === 'th' ? 'สแกน QR เพื่อทดลองใช้ Scanalyze' : 'Scan to try Scanalyze'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowQr(false)}
                  aria-label={lang === 'th' ? 'ปิดกล่องคิวอาร์โค้ด' : 'Close QR codes'}
                  className="flex h-11 w-11 -mr-2.5 -my-2.5 items-center justify-center rounded-full text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--line)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center">
                  <img
                    src={project.qrCodes.ios}
                    alt={
                      lang === 'th'
                        ? 'คิวอาร์โค้ดสำหรับทดลองใช้ Scanalyze iOS TestFlight'
                        : 'QR code for Scanalyze iOS TestFlight beta'
                    }
                    width={getAssetDims(project.qrCodes.ios, 256, 256).width}
                    height={getAssetDims(project.qrCodes.ios, 256, 256).height}
                    decoding="async"
                    className="h-28 w-28 object-contain"
                  />
                  <span className="mt-1.5 text-xs text-[var(--ink-2)]">iOS TestFlight</span>
                </div>
                <div className="flex flex-col items-center">
                  <img
                    src={project.qrCodes.web}
                    alt={
                      lang === 'th'
                        ? 'คิวอาร์โค้ดสำหรับเปิด Scanalyze WebApp'
                        : 'QR code for Scanalyze WebApp'
                    }
                    width={getAssetDims(project.qrCodes.web, 256, 256).width}
                    height={getAssetDims(project.qrCodes.web, 256, 256).height}
                    decoding="async"
                    className="h-28 w-28 object-contain"
                  />
                  <span className="mt-1.5 text-xs text-[var(--ink-2)]">Scanalyze WebApp</span>
                </div>
              </div>
            </div>
          )}

          {/* Extra Thumbnails if project has multiple real screens/photos */}
          {gallery.length > 1 && (
            <div className="no-print mt-5 flex items-center gap-2.5 overflow-x-auto pb-1 pr-6 no-scrollbar thumb-rail-mask">
              {gallery.map((item, idx) => {
                const thumbDims = getAssetDims(item.src, 1200, 800)
                const thumbLabel = item.caption?.[lang] || `${project.title} ${idx + 1}`
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    aria-label={
                      lang === 'th' ? `เลือกภาพ: ${thumbLabel}` : `Select image: ${thumbLabel}`
                    }
                    aria-pressed={idx === activeMediaIdx}
                    className={`shrink-0 h-14 w-22 rounded-[8px] overflow-hidden border border-[var(--line)] cursor-pointer transition-opacity ${
                      idx === activeMediaIdx
                        ? 'opacity-100 ring-1 ring-[#111]'
                        : 'opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt=""
                      width={thumbDims.width}
                      height={thumbDims.height}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
