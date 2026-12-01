import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode, RefObject } from 'react'
import { useRef } from 'react'
import type { WindowId } from '../data/content'

type Props = {
  id: WindowId
  title: string
  active: boolean
  open: boolean
  desktopMode: boolean
  maximized: boolean
  styleVars?: CSSProperties
  className?: string
  contentClassName?: string
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onToggleMaximize: () => void
  onMove: (left: number, top: number) => void
  zIndex: number
  position?: { left: number; top: number } | null
  children: ReactNode
  windowRef?: RefObject<HTMLElement | null>
}

export function Window({
  id,
  title,
  active,
  open,
  desktopMode,
  maximized,
  styleVars,
  className = '',
  contentClassName = '',
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  zIndex,
  position,
  children,
  windowRef,
}: Props) {
  const drag = useRef<{ dx: number; dy: number } | null>(null)

  if (desktopMode && !open) return null

  const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    onFocus()
    if (!desktopMode || maximized || e.button !== 0) return
    if ((e.target as HTMLElement).closest('button')) return
    const node = e.currentTarget.parentElement
    if (!node) return
    const mesa = document.getElementById('desktop')
    if (!mesa) return
    const r = node.getBoundingClientRect()
    const m = mesa.getBoundingClientRect()
    drag.current = {
      dx: e.clientX - (r.left - m.left),
      dy: e.clientY - (r.top - m.top),
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!drag.current) return
    const mesa = document.getElementById('desktop')
    const node = e.currentTarget.parentElement
    if (!mesa || !node) return
    const m = mesa.getBoundingClientRect()
    const x = Math.min(Math.max(e.clientX - drag.current.dx, 60 - node.offsetWidth), m.width - 60)
    const y = Math.min(Math.max(e.clientY - drag.current.dy, 0), m.height - 110)
    onMove(x, y)
  }

  const endDrag = () => {
    drag.current = null
  }

  const posStyle: CSSProperties =
    desktopMode && position && !maximized
      ? { left: position.left, top: position.top, width: undefined }
      : {}

  return (
    <section
      id={id}
      ref={windowRef as RefObject<HTMLElement>}
      className={[
        'janela',
        active ? 'ativa' : '',
        maximized ? 'cheia' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ ...styleVars, ...posStyle, zIndex }}
      tabIndex={-1}
      aria-labelledby={`t-${id}`}
      onPointerDown={() => onFocus()}
    >
      <header
        className="jt"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if (!(e.target as HTMLElement).closest('button')) onToggleMaximize()
        }}
      >
        <span className="semaforo">
          <button type="button" aria-label={`Fechar ${title}`} onClick={onClose} />
          <button type="button" aria-label={`Minimizar ${title}`} onClick={onMinimize} />
          <button type="button" aria-label={`Ampliar ${title}`} onClick={onToggleMaximize} />
        </span>
        <h2 id={`t-${id}`}>{title}</h2>
      </header>
      <div className={`jc ${contentClassName}`}>{children}</div>
    </section>
  )
}
