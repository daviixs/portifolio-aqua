import { useEffect, useRef, useState } from 'react'

type Rect = { left: number; top: number; width: number; height: number }

type Props = {
  enabled: boolean
}

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return true
  return Boolean(
    target.closest(
      '.janela, .dock, .menubar, .icone, a, button, input, textarea, select, [role="button"]',
    ),
  )
}

export function DesktopMarquee({ enabled }: Props) {
  const start = useRef<{ x: number; y: number } | null>(null)
  const [rect, setRect] = useState<Rect | null>(null)

  useEffect(() => {
    if (!enabled) {
      start.current = null
      setRect(null)
      return
    }

    const mesa = document.getElementById('desktop')
    if (!mesa) return

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType === 'touch') return
      if (isInteractiveTarget(e.target)) return
      const box = mesa.getBoundingClientRect()
      start.current = { x: e.clientX - box.left, y: e.clientY - box.top }
      setRect({ left: start.current.x, top: start.current.y, width: 0, height: 0 })
      mesa.setPointerCapture(e.pointerId)
    }

    const onMove = (e: PointerEvent) => {
      if (!start.current) return
      const box = mesa.getBoundingClientRect()
      const x = e.clientX - box.left
      const y = e.clientY - box.top
      const left = Math.min(start.current.x, x)
      const top = Math.min(start.current.y, y)
      setRect({
        left,
        top,
        width: Math.abs(x - start.current.x),
        height: Math.abs(y - start.current.y),
      })
    }

    const onUp = (e: PointerEvent) => {
      if (!start.current) return
      start.current = null
      setRect(null)
      if (mesa.hasPointerCapture(e.pointerId)) mesa.releasePointerCapture(e.pointerId)
    }

    mesa.addEventListener('pointerdown', onDown)
    mesa.addEventListener('pointermove', onMove)
    mesa.addEventListener('pointerup', onUp)
    mesa.addEventListener('pointercancel', onUp)

    return () => {
      mesa.removeEventListener('pointerdown', onDown)
      mesa.removeEventListener('pointermove', onMove)
      mesa.removeEventListener('pointerup', onUp)
      mesa.removeEventListener('pointercancel', onUp)
    }
  }, [enabled])

  if (!enabled || !rect || (rect.width < 2 && rect.height < 2)) return null

  return (
    <div
      className="desktop-marquee"
      aria-hidden="true"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      }}
    />
  )
}
