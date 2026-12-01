import { useEffect, useRef, useState } from 'react'
import { playSound, unlockAudio } from '../audio/systemSounds'
import { dockItems, type WindowId } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import { AquaIcon } from './AquaIcon'

type Props = {
  activeId: WindowId
  openIds: Set<WindowId>
  onOpen: (id: WindowId) => void
}

export function Dock({ activeId, openIds, onOpen }: Props) {
  const { t } = useLanguage()
  const labels = Object.fromEntries(t.dock.map((item) => [item.id, item.label])) as Record<
    WindowId,
    string
  >
  const dockRef = useRef<HTMLElement>(null)
  const [mag, setMag] = useState(false)
  const [scales, setScales] = useState<Record<string, number>>({})
  const [bounce, setBounce] = useState<WindowId | null>(null)
  const px = useRef<number | null>(null)
  const frame = useRef(0)

  useEffect(() => {
    if (!bounce) return
    const t = window.setTimeout(() => setBounce(null), 1000)
    return () => window.clearTimeout(t)
  }, [bounce])

  const lupa = () => {
    frame.current = 0
    const dock = dockRef.current
    if (!dock || px.current === null) return
    const next: Record<string, number> = {}
    const items = dock.querySelectorAll<HTMLElement>('li[data-id]')
    const MAX = 1.9
    const ALCANCE = 150
    items.forEach((li) => {
      const id = li.dataset.id
      if (!id) return
      const r = li.getBoundingClientRect()
      const d = Math.abs(px.current! - (r.left + r.width / 2))
      const s =
        d < ALCANCE ? 1 + (MAX - 1) * Math.cos((d / ALCANCE) * (Math.PI / 2)) : 1
      next[id] = Number(s.toFixed(3))
    })
    setScales(next)
  }

  const handleOpen = (id: WindowId) => {
    void unlockAudio()
    playSound('dock')
    setBounce(id)
    onOpen(id)
  }

  return (
    <nav className={`dock${mag ? ' mag' : ''}`} ref={dockRef} aria-label="Dock">
      <ul
        onPointerMove={(e) => {
          if (
            e.pointerType !== 'mouse' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            !window.matchMedia('(min-width: 561px)').matches
          ) {
            return
          }
          setMag(true)
          px.current = e.clientX
          if (!frame.current) frame.current = requestAnimationFrame(lupa)
        }}
        onPointerLeave={() => {
          px.current = null
          setMag(false)
          setScales({})
        }}
      >
        {dockItems.map((item) => {
          const isOpen = openIds.has(item.id)
          const isActive = activeId === item.id
          const isPending = item.id === 'projetos' && !isOpen
          return (
            <li
              key={item.id}
              data-id={item.id}
              style={{ ['--s' as string]: scales[item.id] ?? 1 }}
              className={[
                bounce === item.id ? 'saltando' : '',
                isPending ? 'pendente' : '',
              ]
                .filter(Boolean)
                .join(' ') || undefined}
            >
              <a
                href={`#${item.id}`}
                className={[isOpen ? 'aberta' : '', isActive ? 'ativa' : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={(e) => {
                  e.preventDefault()
                  handleOpen(item.id)
                }}
              >
                <AquaIcon name={item.icon} label={labels[item.id] ?? item.label} />
                <span>{labels[item.id] ?? item.label}</span>
              </a>
            </li>
          )
        })}
        <li className="sep" aria-hidden="true" />
        <li
          className="enfeite"
          aria-hidden="true"
          style={{ ['--s' as string]: scales.lixeira ?? 1 }}
          data-id="lixeira"
        >
          <button
            type="button"
            className="dock-lixeira"
            onClick={() => {
              void unlockAudio()
              playSound('error')
            }}
          >
            <AquaIcon name="lixeira" label="Lixeira" />
            <span>Lixeira</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}
