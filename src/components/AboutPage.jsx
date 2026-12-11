import { ArrowLeft, ArrowUpRight, Github, Linkedin, Facebook, Mail, FileText } from 'lucide-react'
import { PROFILE, LINKEDIN_POSTS } from '../data/projectsData'
import { EDUCATION, EXPERIENCES, SKILLS, CERTIFICATES } from '../data/aboutData'
import { getAssetDims } from '../data/assetDimensions'
import { handleSpaClick } from '../utils/navigation'
import LinkedInPosts from './LinkedInPosts'

export default function AboutPage({ lang, onBack, onOpenLightbox }) {
  const portraitDims = getAssetDims(PROFILE.portrait, 453, 680)
  const newTabLabel = lang === 'th' ? ' (เปิดในแท็บใหม่)' : ' (opens in new tab)'

  return (
    <div className="mx-auto max-w-[1160px] px-[var(--gutter)] pt-6 md:pt-14 pb-24">
      <a
        href="/"
        onClick={(e) => handleSpaClick(e, onBack)}
        className="no-print inline-flex items-center gap-1.5 min-h-[44px] text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors mb-6 md:mb-8"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{lang === 'th' ? 'กลับไปหน้าโปรเจกต์ทั้งหมด' : 'Back to projects'}</span>
      </a>

      {/* Profile Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16 border-b border-[var(--line)]">
        <div className="lg:col-span-7">
          <h1
            className="font-light tracking-[-0.03em] leading-[1.08] text-[var(--ink)]"
            style={{ fontSize: 'var(--title)' }}
          >
            {lang === 'th' ? PROFILE.fullNameTh : PROFILE.fullName}
            <span className="text-[var(--ink-2)] font-light">
              {' '}
              ({lang === 'th' ? PROFILE.nicknameTh : PROFILE.nickname})
            </span>
          </h1>
          <div className="mt-3 text-[15px] sm:text-base text-[var(--ink-2)] space-y-0.5">
            <p>{PROFILE.location[lang]}</p>
            <p className="font-medium text-[var(--ink)]">{PROFILE.role[lang]}</p>
          </div>
          <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-[var(--ink)]">
            {PROFILE.bioParagraphs[lang].map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-[var(--ink-2)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <a
              href={PROFILE.facebook}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.facebookName}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">{newTabLabel}</span>
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] underline underline-offset-4 text-[var(--ink)] hover:opacity-70"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'th' ? 'เปิดเรซูเม่ PDF' : 'Resume PDF'}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">{newTabLabel}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-start lg:justify-end">
          <div className="w-full max-w-[320px] rounded-[14px] bg-white pt-4 px-4 overflow-hidden border border-[var(--line)]">
            <img
              src={PROFILE.portrait}
              alt={
                lang === 'th'
                  ? `ภาพถ่าย ${PROFILE.fullNameTh}`
                  : `Portrait of ${PROFILE.fullName}`
              }
              width={portraitDims.width}
              height={portraitDims.height}
              fetchPriority="high"
              decoding="async"
              className="mx-auto h-[340px] w-auto object-contain object-bottom block"
            />
          </div>
        </div>
      </section>

      {/* Experience & Leadership with Real Photos & Official Logos */}
      <section className="py-16 border-b border-[var(--line)]">
        <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--ink)] mb-10">
          {lang === 'th' ? 'ประสบการณ์การทำงานและกิจกรรม' : 'Experience & Leadership'}
        </h2>

        <div className="space-y-14">
          {EXPERIENCES.map((exp) => {
            const hasPhotos = exp.photos && exp.photos.length > 0
            const logoDims = getAssetDims(exp.logo, 160, 60)
            const orgDisplay = lang === 'th' ? exp.organizationTh : exp.organization
            return (
              <div key={exp.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className={hasPhotos ? 'lg:col-span-6' : 'lg:col-span-12 max-w-[780px]'}>
                  <div className="flex items-center gap-3.5 mb-4">
                    <img
                      src={exp.logo}
                      alt=""
                      width={logoDims.width}
                      height={logoDims.height}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-auto max-w-[125px] object-contain"
                    />
                    <span className="text-sm text-[var(--ink-2)] tabular-nums">
                      {exp.period[lang]}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[var(--ink)]">
                    {orgDisplay}
                  </h3>
                  <p className="text-[15px] text-[var(--ink-2)] mt-0.5">{exp.role[lang]}</p>

                  <ul className="mt-4 space-y-2.5 text-[15px] sm:text-base leading-relaxed text-[var(--ink-2)]">
                    {exp.bullets[lang].map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[var(--ink)] shrink-0"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {hasPhotos && (
                  <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
                    {exp.photos.map((photo, idx) => {
                      const photoDims = getAssetDims(photo.src, 1200, 900)
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => onOpenLightbox(exp.photos, idx)}
                          className="text-left cursor-zoom-in group rounded-[10px]"
                        >
                          <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-[#f4f4f2] border border-[var(--line)]">
                            <img
                              src={photo.src}
                              alt=""
                              width={photoDims.width}
                              height={photoDims.height}
                              className="h-full w-full object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          <p className="mt-2 text-sm text-[var(--ink-2)] line-clamp-1">
                            {photo.caption[lang]}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Shared LinkedIn Posts Component */}
      <LinkedInPosts
        posts={LINKEDIN_POSTS}
        lang={lang}
        onOpenLightbox={onOpenLightbox}
        variant="about"
      />

      {/* Education with Official Institution Logos */}
      <section className="py-16 border-b border-[var(--line)]">
        <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--ink)] mb-8">
          {lang === 'th' ? 'การศึกษา' : 'Education'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION.map((edu) => {
            const eduLogoDims = getAssetDims(edu.logo, 160, 60)
            return (
              <div key={edu.id} className="space-y-3">
                <div className="h-12 flex items-center">
                  <img
                    src={edu.logo}
                    alt=""
                    width={eduLogoDims.width}
                    height={eduLogoDims.height}
                    loading="lazy"
                    decoding="async"
                    className="max-h-12 w-auto max-w-[200px] object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[var(--ink)]">
                  {edu.institution[lang]}
                </h3>
                <p className="text-[15px] text-[var(--ink-2)]">{edu.degree[lang]}</p>
                <p className="text-sm text-[var(--ink-3)] tabular-nums">{edu.period}</p>
                <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
                  {edu.details[lang]}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 border-b border-[var(--line)]">
        <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--ink)] mb-8">
          {lang === 'th' ? 'ทักษะและเครื่องมือ' : 'Skills'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILLS.map((group) => (
            <div key={group.category.en}>
              <h3 className="text-base font-semibold text-[var(--ink)] mb-2">
                {group.category[lang]}
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates (default object-contain p-1.5 to prevent A4 border clipping) */}
      <section className="pt-16">
        <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[var(--ink)] mb-8">
          {lang === 'th' ? 'ใบรับรองและเกียรติบัตร' : 'Certificates'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, idx) => {
            const certDims = getAssetDims(cert.image, 1200, 850)
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    CERTIFICATES.map((c) => ({
                      src: c.image,
                      caption: {
                        en: `${c.title.en} — ${c.issuer.en} (${c.date.en})`,
                        th: `${c.title.th} — ${c.issuer.th} (${c.date.th})`,
                      },
                    })),
                    idx,
                  )
                }
                className="text-left cursor-zoom-in group rounded-[10px]"
              >
                <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-white border border-[var(--line)]">
                  <img
                    src={cert.image}
                    alt=""
                    width={certDims.width}
                    height={certDims.height}
                    className="h-full w-full object-contain p-1.5"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 text-[15px] font-semibold text-[var(--ink)]">
                  {cert.title[lang]}
                </div>
                <div className="text-sm text-[var(--ink-2)]">
                  {cert.issuer[lang]} · <span className="tabular-nums">{cert.date[lang]}</span>
                </div>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
