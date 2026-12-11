import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { handleSpaClick } from '../utils/navigation'

export default function NotFound({ lang, onBackHome, onGoAbout }) {
  useEffect(() => {
    const existing = document.querySelector('meta[name="robots"]')
    const prevContent = existing?.getAttribute('content') || null
    let created = false
    let meta = existing

    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'robots')
      document.head.appendChild(meta)
      created = true
    }
    meta.setAttribute('content', 'noindex')

    return () => {
      if (created && meta.parentNode) {
        meta.parentNode.removeChild(meta)
      } else if (prevContent !== null) {
        meta.setAttribute('content', prevContent)
      }
    }
  }, [])

  return (
    <section className="mx-auto max-w-[760px] px-[var(--gutter)] py-20 sm:py-28 text-center">
      <p className="text-sm font-medium tracking-wider uppercase text-[var(--ink-3)] tabular-nums">
        404
      </p>
      <h1
        className="mt-3 font-light tracking-[-0.03em] leading-[1.08] text-[var(--ink)]"
        style={{ fontSize: 'var(--title)' }}
      >
        {lang === 'th' ? 'ไม่พบหน้าที่คุณต้องการ' : 'Page not found'}
      </h1>
      <p className="mt-4 mx-auto max-w-md text-base text-[var(--ink-2)] leading-relaxed">
        {lang === 'th'
          ? 'ลิงก์นี้อาจถูกย้ายหรือไม่มีอยู่บน sirawich.com ลองกลับไปดูหน้าแรกหรือโปรเจกต์ทั้งหมดแทนได้ครับ'
          : 'This URL does not exist on sirawich.com. You can head back to the portfolio homepage or explore the About page.'}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="/"
          onClick={(e) => handleSpaClick(e, onBackHome)}
          className="inline-flex items-center gap-2 min-h-[44px] rounded-[8px] bg-[var(--ink)] px-5 py-2.5 text-[15px] font-medium text-white hover:opacity-85 transition-opacity"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'th' ? 'กลับหน้าแรก' : 'Back to sirawich.com'}</span>
        </a>
        <a
          href="/about"
          onClick={(e) => handleSpaClick(e, onGoAbout)}
          className="inline-flex items-center min-h-[44px] px-3 text-[15px] font-medium underline underline-offset-4 text-[var(--ink)] hover:opacity-70 transition-opacity"
        >
          {lang === 'th' ? 'เกี่ยวกับผม & ประสบการณ์' : 'About & Experience'}
        </a>
      </div>
    </section>
  )
}
