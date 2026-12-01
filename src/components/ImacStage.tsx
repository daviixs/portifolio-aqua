import { useEffect, useId, useRef } from 'react'

type Props = {
  reducedMotion: boolean
}

function AppleMark({ className, uid }: { className?: string; uid: string }) {
  const chrome = `${uid}-chrome`
  const shine = `${uid}-shine`
  const soft = `${uid}-soft`

  return (
    <svg
      className={className}
      viewBox="0 0 170 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={chrome} x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="18%" stopColor="#e8ebef" />
          <stop offset="42%" stopColor="#a8b0b8" />
          <stop offset="58%" stopColor="#f4f6f8" />
          <stop offset="78%" stopColor="#8b939c" />
          <stop offset="100%" stopColor="#5c636b" />
        </linearGradient>
        <linearGradient id={shine} x1="35%" y1="0%" x2="65%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <filter id={soft} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#16325a" floodOpacity="0.3" />
        </filter>
      </defs>
      <g filter={`url(#${soft})`}>
        <path
          fill={`url(#${chrome})`}
          d="M150.2 111.7c-.2-20.1 16.4-29.8 17.1-30.2-9.3-13.6-23.8-15.5-28.9-15.7-12.3-1.3-24 7.3-30.2 7.3s-15.7-7.1-25.8-6.9c-13.3.2-25.5 7.7-32.4 19.6-13.8 23.9-3.5 59.4 9.9 78.8 6.6 9.5 14.4 20.1 24.7 19.7 9.9-.4 13.6-6.4 25.5-6.4s15.3 6.4 25.8 6.2c10.7-.2 17.4-9.7 23.9-19.2 7.5-11 10.6-21.6 10.8-22.1-.2-.1-20.7-7.9-20.9-31.5z"
        />
        <path
          fill={`url(#${chrome})`}
          d="M131.2 43.2c5.4-6.5 9-15.6 8-24.6-7.8.3-17.2 5.2-22.8 11.7-5 5.8-9.4 15.1-8.2 24 9.2.7 18.5-4.7 23-11.1z"
        />
        <path
          fill={`url(#${shine})`}
          d="M150.2 111.7c-.2-20.1 16.4-29.8 17.1-30.2-9.3-13.6-23.8-15.5-28.9-15.7-12.3-1.3-24 7.3-30.2 7.3s-15.7-7.1-25.8-6.9c-13.3.2-25.5 7.7-32.4 19.6-13.8 23.9-3.5 59.4 9.9 78.8 6.6 9.5 14.4 20.1 24.7 19.7 9.9-.4 13.6-6.4 25.5-6.4s15.3 6.4 25.8 6.2c10.7-.2 17.4-9.7 23.9-19.2 7.5-11 10.6-21.6 10.8-22.1-.2-.1-20.7-7.9-20.9-31.5z"
        />
        <path
          fill={`url(#${shine})`}
          d="M131.2 43.2c5.4-6.5 9-15.6 8-24.6-7.8.3-17.2 5.2-22.8 11.7-5 5.8-9.4 15.1-8.2 24 9.2.7 18.5-4.7 23-11.1z"
        />
      </g>
    </svg>
  )
}

export function ImacStage({ reducedMotion }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const uid = useId().replace(/:/g, '')

  useEffect(() => {
    if (reducedMotion) return
    const host = hostRef.current
    const mark = markRef.current
    if (!host || !mark) return

    const drag = { active: false, x: 0, y: 0, yaw: 12, pitch: -6 }
    let raf = 0

    const apply = () => {
      mark.style.transform = `rotateX(${drag.pitch}deg) rotateY(${drag.yaw}deg)`
    }

    const onDown = (e: PointerEvent) => {
      e.stopPropagation()
      drag.active = true
      drag.x = e.clientX
      drag.y = e.clientY
      host.setPointerCapture(e.pointerId)
      host.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (!drag.active) return
      e.stopPropagation()
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      drag.x = e.clientX
      drag.y = e.clientY
      drag.yaw += dx * 0.45
      drag.pitch = Math.max(-28, Math.min(22, drag.pitch - dy * 0.35))
      apply()
    }
    const onUp = (e: PointerEvent) => {
      drag.active = false
      if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId)
      host.style.cursor = 'grab'
    }

    const tick = () => {
      if (!drag.active) {
        drag.yaw += 0.32
        apply()
      }
      raf = requestAnimationFrame(tick)
    }

    apply()
    tick()
    host.addEventListener('pointerdown', onDown)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerup', onUp)
    host.addEventListener('pointercancel', onUp)

    return () => {
      cancelAnimationFrame(raf)
      host.removeEventListener('pointerdown', onDown)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerup', onUp)
      host.removeEventListener('pointercancel', onUp)
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <div className="mac-palco mac-palco--static" aria-hidden="true">
        <AppleMark className="mac-apple-mark" uid={`${uid}s`} />
      </div>
    )
  }

  return (
    <div className="mac-palco mac-palco--apple" ref={hostRef} aria-hidden="true">
      <div className="mac-apple-stage">
        <div className="mac-apple-spin" ref={markRef}>
          <div className="mac-apple-face mac-apple-face--front">
            <AppleMark className="mac-apple-mark" uid={`${uid}f`} />
          </div>
          <div className="mac-apple-face mac-apple-face--back">
            <AppleMark className="mac-apple-mark" uid={`${uid}b`} />
          </div>
        </div>
      </div>
    </div>
  )
}
