import { memo, useEffect, useRef, useState, useCallback } from 'react'
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { CATEGORIES } from '../data/projectsData'
import { getAssetDims } from '../data/assetDimensions'
import { handleSpaClick, isModifiedEvent } from '../utils/navigation'

function mod(n, m) {
  if (m <= 0) return 0
  return ((n % m) + m) % m
}

function ConcaveRingInner({
  projects,
  lang,
  onSelectProject,
  onZoomChange,
  disabled = false,
}) {
  const count = projects.length
  const stageRef = useRef(null)
  const cardRefs = useRef([])

  // Exact original continuous physics state stored in refs for zero-jank 60/120fps rendering
  const posRef = useRef(0) // continuous index position (float)
  const velRef = useRef(0) // velocity in items/frame
  const targetRef = useRef(null) // snap target when clicking or using arrows
  const draggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartPosRef = useRef(0)
  const dragMovedRef = useRef(false)
  const lastPointerXRef = useRef(0)
  const lastPointerTimeRef = useRef(0)
  const lastWheelTimeRef = useRef(0)
  const zoomedRef = useRef(false)
  const activeIdxRef = useRef(0)

  const [activeIdx, setActiveIdx] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const setZoom = useCallback(
    (next) => {
      if (zoomedRef.current === next) return
      zoomedRef.current = next
      setIsZoomed(next)
      onZoomChange?.(next)
    },
    [onZoomChange],
  )

  const snapTo = useCallback(
    (index) => {
      const curr = posRef.current
      let delta = mod(index - mod(curr, count), count)
      if (delta > count / 2) delta -= count
      targetRef.current = curr + delta
      velRef.current = 0
    },
    [count],
  )

  const stepBy = useCallback(
    (dir) => {
      if (zoomedRef.current) setZoom(false)
      const base = targetRef.current !== null ? targetRef.current : Math.round(posRef.current)
      targetRef.current = base + dir
      velRef.current = 0
    },
    [setZoom],
  )

  // Keyboard Left/Right + Escape support (disabled while Lightbox open)
  useEffect(() => {
    if (disabled) return
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return
      }
      if (e.key === 'Escape' && zoomedRef.current) {
        setZoom(false)
      } else if (e.key === 'ArrowRight') {
        stepBy(1)
      } else if (e.key === 'ArrowLeft') {
        stepBy(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [disabled, setZoom, stepBy])

  // Exact original horizontal wheel / trackpad gesture listener (proportional to trackpad speed)
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const onWheel = (e) => {
      const absX = Math.abs(e.deltaX)
      const absY = Math.abs(e.deltaY)
      const useHorizontal = absX > absY * 0.8 || e.shiftKey
      if (!useHorizontal) return
      e.preventDefault()
      if (zoomedRef.current) setZoom(false)
      targetRef.current = null
      const delta = e.shiftKey && absX < absY ? e.deltaY : e.deltaX
      velRef.current += delta * 0.00052
      lastWheelTimeRef.current = performance.now()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setZoom])

  // Exact original 60/120fps concave ring animation loop
  useEffect(() => {
    let rafId = 0

    const renderFrame = () => {
      const stage = stageRef.current
      if (stage) {
        const w = stage.clientWidth || 1280
        const cardW = Math.min(440, Math.max(240, w * (w < 640 ? 0.64 : 0.315)))
        const cardH = cardW * (10 / 16)
        const angleStep = 0.285 // radians between adjacent cards (~16.3 deg)
        const radius = (cardW * 1.07) / angleStep // concave cylinder radius

        // Physics update (exact original momentum & gentle coasting snap)
        if (!draggingRef.current) {
          if (targetRef.current !== null) {
            const diff = targetRef.current - posRef.current
            posRef.current += diff * 0.14
            if (Math.abs(diff) < 0.0012) {
              posRef.current = targetRef.current
              targetRef.current = null
            }
          } else {
            posRef.current += velRef.current
            velRef.current *= 0.925 // silky momentum decay

            // Gentle snap to nearest integer once coasting slows down
            const sinceWheel = performance.now() - lastWheelTimeRef.current
            if (Math.abs(velRef.current) < 0.004 && sinceWheel > 110) {
              const nearest = Math.round(posRef.current)
              const snapDiff = nearest - posRef.current
              posRef.current += snapDiff * 0.14
              if (Math.abs(snapDiff) < 0.001) {
                posRef.current = nearest
                velRef.current = 0
              }
            }
          }
        }

        const currentRounded = mod(Math.round(posRef.current), count)
        if (currentRounded !== activeIdxRef.current) {
          activeIdxRef.current = currentRounded
          setActiveIdx(currentRounded)
        }

        const zoomed = zoomedRef.current

        // Position each card smoothly on the concave cylindrical arc
        for (let i = 0; i < count; i++) {
          const el = cardRefs.current[i]
          if (!el) continue

          // Signed shortest circular distance from center slot
          let rel = mod(i - mod(posRef.current, count), count)
          if (rel > count / 2) rel -= count

          const absRel = Math.abs(rel)
          if (absRel > 3.65) {
            el.style.opacity = '0'
            el.style.pointerEvents = 'none'
            el.style.transform = 'translate3d(-50%, -50%, -1200px)'
            continue
          }

          const theta = rel * angleStep
          const x = Math.sin(theta) * radius
          const z = -(1 - Math.cos(theta)) * radius * 0.72
          const rotY = -theta

          const isCenterCard = absRel < 0.45
          let scale = 1
          let extraZ = 0
          let opacity = Math.max(0, 1 - Math.max(0, absRel - 2.3) * 0.75)

          if (zoomed) {
            if (isCenterCard) {
              scale = w < 640 ? 1.12 : 1.34
              extraZ = 90
              opacity = 1
            } else {
              opacity *= 0.18
            }
          }

          el.style.width = `${cardW}px`
          el.style.height = `${cardH}px`
          el.style.opacity = String(opacity)
          el.style.pointerEvents = absRel < 3.2 ? 'auto' : 'none'
          el.style.zIndex = String(
            Math.round(100 - absRel * 10) + (zoomed && isCenterCard ? 50 : 0),
          )
          el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${(z + extraZ).toFixed(2)}px) rotateY(${rotY.toFixed(4)}rad) scale(${scale})`
        }
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    rafId = requestAnimationFrame(renderFrame)
    return () => cancelAnimationFrame(rafId)
  }, [count])

  // Pointer drag handlers (exact original feel, with deferred pointer capture so desktop clicks hit card links)
  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    draggingRef.current = true
    dragMovedRef.current = false
    targetRef.current = null
    velRef.current = 0
    dragStartXRef.current = e.clientX
    dragStartPosRef.current = posRef.current
    lastPointerXRef.current = e.clientX
    lastPointerTimeRef.current = performance.now()
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const dx = e.clientX - dragStartXRef.current
    if (Math.abs(dx) > 6 && !dragMovedRef.current) {
      dragMovedRef.current = true
      setIsDragging(true)
      if (zoomedRef.current) setZoom(false)
      e.currentTarget.setPointerCapture?.(e.pointerId)
    }
    if (!dragMovedRef.current) return
    const stageW = stageRef.current?.clientWidth || 1280
    const pxPerItem = Math.min(440, Math.max(240, stageW * (stageW < 640 ? 0.64 : 0.315))) * 1.02
    posRef.current = dragStartPosRef.current - dx / pxPerItem

    const now = performance.now()
    const dt = Math.max(8, now - lastPointerTimeRef.current)
    const stepDx = e.clientX - lastPointerXRef.current
    velRef.current = (-stepDx / pxPerItem) * (16 / dt) * 0.72
    lastPointerXRef.current = e.clientX
    lastPointerTimeRef.current = now
  }

  const handlePointerUp = (e) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    setIsDragging(false)
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    if (dragMovedRef.current) {
      setTimeout(() => {
        dragMovedRef.current = false
      }, 0)
    }
  }

  const handleCardClick = (e, idx, project) => {
    if (isModifiedEvent(e) || e.button !== 0) return
    e.preventDefault()
    e.stopPropagation()

    if (dragMovedRef.current) {
      dragMovedRef.current = false
      return
    }

    let rel = mod(idx - mod(posRef.current, count), count)
    if (rel > count / 2) rel -= count

    if (Math.abs(rel) < 0.35) {
      if (zoomedRef.current) {
        setZoom(false)
        onSelectProject(project)
      } else {
        setZoom(true)
      }
    } else {
      if (zoomedRef.current) setZoom(false)
      snapTo(idx)
    }
  }

  const activeProject = projects[activeIdx] || projects[0]
  const activeCat = CATEGORIES.find((c) => c.id === activeProject?.category)
  const newTabLabel = lang === 'th' ? ' (เปิดในแท็บใหม่)' : ' (opens in new tab)'

  return (
    <section
      aria-label={lang === 'th' ? 'แกลเลอรีโปรเจกต์เด่น' : 'Featured Projects Carousel'}
      className="no-print relative w-full overflow-hidden select-none"
      onClick={() => {
        if (isZoomed) setZoom(false)
      }}
    >
      {/* 3D Concave Stage */}
      <div className="relative w-full">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            perspective: '980px',
            perspectiveOrigin: '50% 50%',
            touchAction: 'pan-y',
          }}
          className={`relative w-full h-[240px] sm:h-[360px] md:h-[52svh] max-h-[520px] ${
            isZoomed ? 'cursor-zoom-out' : isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            {projects.map((project, idx) => {
              const isCurrent = idx === activeIdx
              const { width, height } = getAssetDims(project.cover, 1280, 800)
              return (
                <a
                  key={project.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  href={`/project/${project.slug}`}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={(e) => handleCardClick(e, idx, project)}
                  tabIndex={isCurrent ? 0 : -1}
                  aria-hidden={isCurrent ? undefined : 'true'}
                  aria-label={`${project.title} — ${project.tagline[lang]}`}
                  className="pointer-events-auto absolute left-1/2 top-1/2 block rounded-[10px] overflow-hidden bg-[#f4f4f2] border border-[var(--line)] focus-visible:outline-2 focus-visible:outline-[#111]"
                  style={{
                    backfaceVisibility: 'hidden',
                    willChange: 'transform, opacity',
                  }}
                >
                  <img
                    src={project.cover}
                    alt=""
                    width={width}
                    height={height}
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                    loading="eager"
                    decoding={idx === 0 ? 'sync' : 'async'}
                    draggable={false}
                    className="h-full w-full object-cover pointer-events-none block"
                  />
                </a>
              )
            })}
          </div>
        </div>

        {/* Desktop Left / Right Subtle Edge Arrows (44x44px) */}
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            stepBy(-1)
          }}
          aria-label={lang === 'th' ? 'โปรเจกต์ก่อนหน้า' : 'Previous project'}
          className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-[160] h-11 w-11 items-center justify-center rounded-full bg-[#fcfcfc]/95 border border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors duration-150 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation()
            stepBy(1)
          }}
          aria-label={lang === 'th' ? 'โปรเจกต์ถัดไป' : 'Next project'}
          className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-[160] h-11 w-11 items-center justify-center rounded-full bg-[#fcfcfc]/95 border border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--line-strong)] transition-colors duration-150 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Caption & Direct Actions below the Ring */}
      <div className="mx-auto max-w-[660px] px-4 pt-2 sm:pt-3 pb-6 text-center">
        {isZoomed ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3 text-base"
          >
            <a
              href={`/project/${activeProject.slug}`}
              onClick={(e) =>
                handleSpaClick(e, () => {
                  setZoom(false)
                  onSelectProject(activeProject)
                })
              }
              className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[var(--ink)] hover:opacity-70 transition-opacity"
            >
              <span>
                {lang === 'th'
                  ? `เปิดโปรเจกต์ ${activeProject.title}`
                  : `Open ${activeProject.title}`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {activeProject.liveUrl ? (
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
            ) : activeProject.githubUrl ? (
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
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col items-center">
            {/* Mobile Prev / Title + Counter / Next row */}
            <div className="w-full flex items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  stepBy(-1)
                }}
                aria-label={lang === 'th' ? 'โปรเจกต์ก่อนหน้า' : 'Previous project'}
                className="flex md:hidden shrink-0 h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] active:bg-black/[0.04] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1 md:flex-initial" aria-live="polite" aria-atomic="true">
                <a
                  href={`/project/${activeProject.slug}`}
                  onClick={(e) => handleSpaClick(e, () => onSelectProject(activeProject))}
                  className="inline-block text-lg sm:text-[21px] font-semibold text-[var(--ink)] hover:opacity-70 transition-opacity leading-snug"
                >
                  {activeProject.title}
                </a>
                <p className="mt-0.5 text-[14px] sm:text-base text-[var(--ink-2)]">
                  {activeCat?.label[lang]} ·{' '}
                  <span className="tabular-nums">
                    {activeIdx + 1} / {count}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  stepBy(1)
                }}
                aria-label={lang === 'th' ? 'โปรเจกต์ถัดไป' : 'Next project'}
                className="flex md:hidden shrink-0 h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] active:bg-black/[0.04] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm sm:text-[15px] text-[var(--ink-2)]">
              <a
                href={`/project/${activeProject.slug}`}
                onClick={(e) => handleSpaClick(e, () => onSelectProject(activeProject))}
                className="inline-flex items-center min-h-[44px] px-1 underline underline-offset-4 font-medium text-[var(--ink)] hover:opacity-70 transition-opacity"
              >
                {lang === 'th' ? 'ดูรายละเอียดโปรเจกต์ →' : 'Open project →'}
              </a>
              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 min-h-[44px] px-1 underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
                >
                  <span>{lang === 'th' ? 'เว็บจริง' : 'Visit site'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              ) : activeProject.githubUrl ? (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 min-h-[44px] px-1 underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              ) : null}
              <span className="sm:hidden text-xs text-[var(--ink-3)] w-full">
                {lang === 'th' ? 'ปัดซ้าย-ขวาหรือกดลูกศรเพื่อเลื่อนดู' : 'Swipe or tap arrows to browse'}
              </span>
              <span className="hidden sm:inline text-[var(--ink-3)]">
                {lang === 'th' ? 'ลากหรือเลื่อนซ้าย-ขวาได้' : 'Drag or scroll horizontally'}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function ConcaveRing(props) {
  if (!props.projects || props.projects.length === 0) return null
  return <ConcaveRingInner {...props} />
}

export default memo(ConcaveRing)
