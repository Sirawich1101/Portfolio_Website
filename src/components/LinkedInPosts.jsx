import { memo } from 'react'
import { ArrowUpRight, Linkedin } from 'lucide-react'
import { PROFILE } from '../data/projectsData'
import { getAssetDims } from '../data/assetDimensions'

function LinkedInPosts({ posts, lang, onOpenLightbox, variant = 'home' }) {
  const isHome = variant === 'home'
  const newTabLabel = lang === 'th' ? ' (เปิดในแท็บใหม่)' : ' (opens in new tab)'

  const renderPhotos = (photos) => {
    const isThree = photos.length === 3
    const gridClass = isThree ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'

    return (
      <div className={`grid ${gridClass} gap-2.5 sm:gap-3`}>
        {photos.map((photo, idx) => {
          const { width, height } = getAssetDims(photo.src, 1200, 800)
          const caption = photo.caption[lang] || photo.caption.en
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpenLightbox(photos, idx)}
              aria-label={
                lang === 'th' ? `ขยายภาพ: ${caption}` : `Inspect image: ${caption}`
              }
              className={`cursor-zoom-in text-left rounded-[10px] ${
                isThree && idx === 0 ? 'col-span-2' : ''
              }`}
            >
              <div className="aspect-[3/2] rounded-[10px] overflow-hidden bg-[#f4f4f2] border border-[var(--line)]">
                <img
                  src={photo.src}
                  alt={caption}
                  width={width}
                  height={height}
                  decoding="async"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  if (isHome) {
    return (
      <section className="mx-auto max-w-[1240px] px-[var(--gutter)] py-16 sm:py-24 border-t border-[var(--line)]">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--ink)]">
              {lang === 'th' ? 'โพสต์จาก LinkedIn' : 'LinkedIn Posts'}
            </h2>
            <p className="mt-1.5 text-[15px] text-[var(--ink-2)]">
              {lang === 'th'
                ? 'กิจกรรมและประสบการณ์ที่แบ่งปันบน LinkedIn'
                : 'Highlights shared on LinkedIn'}
            </p>
          </div>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] text-[15px] underline underline-offset-4 text-[var(--ink-2)] hover:text-[var(--ink)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{newTabLabel}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between pt-6 border-t border-[var(--line)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-sm text-[var(--ink-2)] mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </span>
                  <span className="tabular-nums">{post.date[lang]}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-[var(--ink)] leading-snug">
                  {post.title[lang]}
                </h3>

                <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[var(--ink-2)]">
                  {post.paragraphs[lang].map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-5">{renderPhotos(post.photos)}</div>
              </div>

              <div className="mt-4">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] text-[15px] font-medium underline underline-offset-4 text-[var(--ink)] hover:opacity-70 transition-opacity"
                >
                  <span>
                    {lang === 'th' ? 'ดูโพสต์ต้นฉบับบน LinkedIn' : 'View post on LinkedIn'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 border-b border-[var(--line)]">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--ink)]">
          {lang === 'th' ? 'โพสต์จาก LinkedIn' : 'LinkedIn Posts'}
        </h2>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="me noopener noreferrer"
          className="inline-flex items-center gap-1 min-h-[44px] text-sm underline underline-offset-4 text-[var(--ink-2)] hover:text-[var(--ink)]"
        >
          <span>{lang === 'th' ? 'ดูโปรไฟล์ LinkedIn' : 'View LinkedIn profile'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">{newTabLabel}</span>
        </a>
      </div>

      <div className="space-y-14">
        {posts.map((post) => (
          <article key={post.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-sm text-[var(--ink-2)] tabular-nums mb-2">
                <Linkedin className="h-4 w-4 text-[var(--ink)]" aria-hidden="true" />
                <span>{post.date[lang]}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[var(--ink)] leading-snug">
                {post.title[lang]}
              </h3>
              <div className="mt-4 space-y-3 text-[15px] sm:text-base leading-relaxed text-[var(--ink-2)]">
                {post.paragraphs[lang].map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 min-h-[44px] text-[15px] font-medium underline underline-offset-4 text-[var(--ink)] hover:opacity-70 transition-opacity"
              >
                <span>
                  {lang === 'th' ? 'ดูโพสต์ต้นฉบับบน LinkedIn' : 'View post on LinkedIn'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">{newTabLabel}</span>
              </a>
            </div>

            <div className="lg:col-span-6">{renderPhotos(post.photos)}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default memo(LinkedInPosts)
