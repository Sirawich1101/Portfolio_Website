import { memo, useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react'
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
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])

  // Continuous physics state stored in refs
  const posRef = useRef(0)
  const velRef = useRef(0)
  const targetRef = useRef(null)
  const draggingRef = useRef(false)
  const dragMovedRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartPosRef = useRef(0)
  const lastPointerXRef = useRef(0)
  const lastPointerTimeRef = useRef(0)
  const lastWheelTimeRef = useRef(0)
  const zoomedRef = useRef(false)
  const zoomProgressRef = useRef(0)
  const activeIdxRef = useRef(0)

  // Performance refs: cached stage size, on-demand rAF, visibility, reduced motion
  const stageWidthRef = useRef(1280)
  const cardSizeRef = useRef({ w: 0, h: 0 })
  const rafIdRef = useRef(0)
  const lastFrameTimeRef = useRef(0)
  const isVisibleRef = useRef(true)
  const reducedMotionRef = useRef(false)
  const isAnimatingRef = useRef(false)
  const dragOriginXRef = useRef(0)

  const [activeIdx, setActiveIdx] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const computeCardMetrics = useCallback((w) => {
    const safeW = w || 1280
    const cardW = Math.min(440, Math.max(240, safeW * (safeW < 640 ? 0.64 : 0.315)))
    const cardH = cardW * (10 / 16)
    return { cardW, cardH }
  }, [])

  const applyCardDimensions = useCallback(
    (w) => {
      const { cardW, cardH } = computeCardMetrics(w)
      if (
        Math.abs(cardSizeRef.current.w - cardW) < 0.5 &&
        Math.abs(cardSizeRef.current.h - cardH) < 0.5
      ) {
        return
      }
      cardSizeRef.current = { w: cardW, h: cardH }
      const wStr = `${cardW.toFixed(1)}px`
      const hStr = `${cardH.toFixed(1)}px`
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        el.style.width = wStr
        el.style.height = hStr
      }
    },
    [computeCardMetrics, count],
  )

  const paintCards = useCallback(() => {
    const w = stageWidthRef.current || 1280
    const cardW = cardSizeRef.current.w || computeCardMetrics(w).cardW
    const angleStep = 0.285
    const radius = (cardW * 1.07) / angleStep
    const zoomP = zoomProgressRef.current

    for (let i = 0; i < count; i++) {
      const el = cardRefs.current[i]
      if (!el) continue

      let rel = mod(i - mod(posRef.current, count), count)
      if (rel > count / 2) rel -= count
      const absRel = Math.abs(rel)

      if (absRel > 3.65) {
        if (el.dataset.hidden !== '1') {
          el.dataset.hidden = '1'
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
          el.style.transform = 'translate3d(-50%, -50%, -1200px)'
        }
        continue
      }

      el.dataset.hidden = '0'
      const theta = rel * angleStep
      const x = Math.sin(theta) * radius
      const z = -(1 - Math.cos(theta)) * radius * 0.72
      const rotY = -theta

      const isCenterCard = absRel < 0.45
      const baseOpacity = Math.max(0, 1 - Math.max(0, absRel - 2.3) * 0.75)

      let scale = 1
      let extraZ = 0
      let opacity = baseOpacity

      if (zoomP > 0.001) {
        if (isCenterCard) {
          const targetScale = w < 640 ? 1.12 : 1.34
          scale = 1 + (targetScale - 1) * zoomP
          extraZ = 90 * zoomP
          opacity = baseOpacity + (1 - baseOpacity) * zoomP
        } else {
          opacity = baseOpacity * (1 - 0.82 * zoomP)
        }
      }

      const opStr = opacity.toFixed(3)
      if (el.style.opacity !== opStr) el.style.opacity = opStr
      const peStr = absRel < 3.2 ? 'auto' : 'none'
      if (el.style.pointerEvents !== peStr) el.style.pointerEvents = peStr
      const zStr = String(
        Math.round(100 - absRel * 10) + (zoomP > 0.5 && isCenterCard ? 50 : 0),
      )
      if (el.style.zIndex !== zStr) el.style.zIndex = zStr
      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${(z + extraZ).toFixed(2)}px) rotateY(${rotY.toFixed(4)}rad) scale(${scale.toFixed(4)})`
    }
  }, [computeCardMetrics, count])

  const syncActiveIdx = useCallback(() => {
    const currentRounded = mod(Math.round(posRef.current), count)
    if (currentRounded !== activeIdxRef.current) {
      activeIdxRef.current = currentRounded
      setActiveIdx(currentRounded)
    }
  }, [count])

  const stopLoop = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = 0
    }
    lastFrameTimeRef.current = 0
    if (isAnimatingRef.current) {
      isAnimatingRef.current = false
      paintCards()
    }
  }, [paintCards])

  const startLoop = useCallback(() => {
    if (!isVisibleRef.current) return

    if (reducedMotionRef.current && !draggingRef.current) {
      if (targetRef.current !== null) {
        posRef.current = targetRef.current
        targetRef.current = null
      } else {
        posRef.current = Math.round(posRef.current)
      }
      velRef.current = 0
      zoomProgressRef.current = zoomedRef.current ? 1 : 0
      syncActiveIdx()
      paintCards()
      return
    }

    if (rafIdRef.current) return
    isAnimatingRef.current = true
    lastFrameTimeRef.current = 0

    const tick = (rafNow) => {
      if (!isVisibleRef.current) {
        rafIdRef.current = 0
        lastFrameTimeRef.current = 0
        isAnimatingRef.current = false
        paintCards()
        return
      }

      // Always derive dt strictly from consecutive rAF timestamps (never mix performance.now() with rAF time)
      const rawMs = lastFrameTimeRef.current ? rafNow - lastFrameTimeRef.current : 16.667
      lastFrameTimeRef.current = rafNow
      const dt = Math.min(32, Math.max(4, rawMs)) / 16.667

      const lerpAlpha = 1 - Math.pow(1 - 0.14, dt)
      const zoomAlpha = 1 - Math.pow(1 - 0.2, dt)
      const sinceWheel = performance.now() - lastWheelTimeRef.current

      if (!draggingRef.current) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - posRef.current
          posRef.current += diff * lerpAlpha
          if (Math.abs(diff) < 0.0008) {
            posRef.current = targetRef.current
            targetRef.current = null
          }
        } else {
          posRef.current += velRef.current * dt
          velRef.current *= Math.pow(0.925, dt)

          // Wait until wheel/trackpad gesture pauses before gently snapping to nearest card
          if (Math.abs(velRef.current) < 0.004 && sinceWheel > 130) {
            const nearest = Math.round(posRef.current)
            const snapDiff = nearest - posRef.current
            posRef.current += snapDiff * lerpAlpha
            if (Math.abs(snapDiff) < 0.0008) {
              posRef.current = nearest
              velRef.current = 0
            }
          }
        }
      }

      const targetZoom = zoomedRef.current ? 1 : 0
      const zoomDiff = targetZoom - zoomProgressRef.current
      if (Math.abs(zoomDiff) < 0.002) {
        zoomProgressRef.current = targetZoom
      } else {
        zoomProgressRef.current += zoomDiff * zoomAlpha
      }

      syncActiveIdx()

      // Never settle or tear down the loop while a wheel/trackpad gesture is still active
      const settled =
        !draggingRef.current &&
        targetRef.current === null &&
        sinceWheel > 180 &&
        Math.abs(velRef.current) < 0.0005 &&
        Math.abs(posRef.current - Math.round(posRef.current)) < 0.0006 &&
        Math.abs(zoomProgressRef.current - targetZoom) < 0.002

      if (settled) {
        posRef.current = Math.round(posRef.current)
        velRef.current = 0
        zoomProgressRef.current = targetZoom
        syncActiveIdx()
        rafIdRef.current = 0
        lastFrameTimeRef.current = 0
        isAnimatingRef.current = false
        paintCards()
        return
      }

      paintCards()
      rafIdRef.current = requestAnimationFrame(tick)
    }

    rafIdRef.current = requestAnimationFrame(tick)
  }, [paintCards, syncActiveIdx])

  const setZoom = useCallback(
    (next) => {
      if (zoomedRef.current === next) return
      zoomedRef.current = next
      setIsZoomed(next)
      onZoomChange?.(next)
      startLoop()
    },
    [onZoomChange, startLoop],
  )

  const snapTo = useCallback(
    (index) => {
      const curr = posRef.current
      let delta = mod(index - mod(curr, count), count)
      if (delta > count / 2) delta -= count
      if (reducedMotionRef.current) {
        posRef.current = Math.round(curr + delta)
        targetRef.current = null
        velRef.current = 0
        syncActiveIdx()
        paintCards()
        return
      }
      targetRef.current = curr + delta
      velRef.current = 0
      startLoop()
    },
    [count, paintCards, startLoop, syncActiveIdx],
  )

  const stepBy = useCallback(
    (dir) => {
      if (zoomedRef.current) setZoom(false)
      const base = targetRef.current !== null ? targetRef.current : Math.round(posRef.current)
      if (reducedMotionRef.current) {
        posRef.current = base + dir
        targetRef.current = null
        velRef.current = 0
        syncActiveIdx()
        paintCards()
        return
      }
      targetRef.current = base + dir
      velRef.current = 0
      startLoop()
    },
    [paintCards, setZoom, startLoop, syncActiveIdx],
  )

  // Reduced-motion preference listener
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    reducedMotionRef.current = mq.matches
    const onChange = (e) => {
      reducedMotionRef.current = e.matches
      if (e.matches) {
        stopLoop()
        posRef.current = Math.round(posRef.current)
        targetRef.current = null
        velRef.current = 0
        zoomProgressRef.current = zoomedRef.current ? 1 : 0
        syncActiveIdx()
        paintCards()
      }
    }
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [paintCards, stopLoop, syncActiveIdx])

  // Initial synchronous layout pass before first paint (eliminates 1-frame flash)
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    stageWidthRef.current = stage.clientWidth || 1280
    applyCardDimensions(stageWidthRef.current)
    paintCards()
  }, [applyCardDimensions, paintCards])

  // ResizeObserver (caches stage width; updates card width/height ONLY on resize)
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const nextW = entry.contentRect.width
      if (Math.abs(nextW - stageWidthRef.current) < 1) return
      stageWidthRef.current = nextW
      applyCardDimensions(nextW)
      paintCards()
    })
    ro.observe(stage)
    return () => ro.disconnect()
  }, [applyCardDimensions, paintCards])

  // IntersectionObserver (pauses rAF completely when off-screen)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true
        isVisibleRef.current = visible
        if (!visible) {
          stopLoop()
        } else {
          paintCards()
          if (
            targetRef.current !== null ||
            Math.abs(velRef.current) >= 0.0005 ||
            Math.abs(posRef.current - Math.round(posRef.current)) >= 0.0005
          ) {
            startLoop()
          }
        }
      },
      { rootMargin: '120px 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      stopLoop()
    }
  }, [paintCards, startLoop, stopLoop])

  // Keyboard Left/Right + Escape support (disabled while Lightbox open; respects modifiers & form fields)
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

  // Horizontal wheel / trackpad gesture listener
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
      const delta = e.shiftKey && absX < absY ? e.deltaY : e.deltaX
      if (reducedMotionRef.current) {
        const now = performance.now()
        if (now - lastWheelTimeRef.current > 240 && Math.abs(delta) > 12) {
          lastWheelTimeRef.current = now
          stepBy(delta > 0 ? 1 : -1)
        }
        return
      }
      targetRef.current = null
      // Normalize line-mode mouse wheels while keeping trackpad pixel glides silky & responsive
      const pixelDelta = e.deltaMode === 1 ? delta * 24 : e.deltaMode === 2 ? delta * 120 : delta
      const nextVel = velRef.current + pixelDelta * 0.00058
      velRef.current = Math.max(-0.45, Math.min(0.45, nextVel))
      lastWheelTimeRef.current = performance.now()
      startLoop()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setZoom, startLoop, stepBy])

  // Pointer drag handlers — defer pointer capture until drag threshold so desktop clicks hit card links!
  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    draggingRef.current = true
    dragMovedRef.current = false
    targetRef.current = null
    velRef.current = 0
    dragStartXRef.current = e.clientX
    dragOriginXRef.current = e.clientX
    dragStartPosRef.current = posRef.current
    lastPointerXRef.current = e.clientX
    lastPointerTimeRef.current = performance.now()
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const rawDx = e.clientX - dragStartXRef.current
    if (!dragMovedRef.current) {
      if (Math.abs(rawDx) <= 6) return
      dragMovedRef.current = true
      // Anchor drag origin at the threshold crossing so there is zero 6px snap jump
      dragOriginXRef.current = e.clientX
      dragStartPosRef.current = posRef.current
      lastPointerXRef.current = e.clientX
      lastPointerTimeRef.current = performance.now()
      setIsDragging(true)
      if (zoomedRef.current) setZoom(false)
      e.currentTarget.setPointerCapture?.(e.pointerId)
      if (!reducedMotionRef.current) {
        startLoop()
      }
      return
    }

    const dx = e.clientX - dragOriginXRef.current
    const pxPerItem = (cardSizeRef.current.w || 320) * 1.02
    posRef.current = dragStartPosRef.current - dx / pxPerItem

    const now = performance.now()
    const dt = Math.max(8, now - lastPointerTimeRef.current)
    const stepDx = e.clientX - lastPointerXRef.current
    if (reducedMotionRef.current) {
      velRef.current = 0
      syncActiveIdx()
      paintCards()
    } else {
      const instantVel = (-stepDx / pxPerItem) * (16.667 / dt) * 0.72
      velRef.current = Math.max(-0.45, Math.min(0.45, velRef.current * 0.45 + instantVel * 0.55))
      startLoop()
    }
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
      // If pointer paused before release, zero stale momentum so it snaps cleanly
      if (performance.now() - lastPointerTimeRef.current > 70) {
        velRef.current = 0
      }
      startLoop()
      // Clear drag flag on next tick so subsequent keyboard activation is never blocked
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
      ref={sectionRef}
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
