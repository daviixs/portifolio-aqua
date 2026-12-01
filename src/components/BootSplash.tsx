import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

type Phase = 'in' | 'hold' | 'out' | 'done'

export function BootSplash() {
  const { locale } = useLanguage()
  const [phase, setPhase] = useState<Phase>('in')
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduce(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduce) {
      setPhase('done')
      return
    }

    const t1 = window.setTimeout(() => setPhase('hold'), 280)
    const t2 = window.setTimeout(() => setPhase('out'), 1100)
    const t3 = window.setTimeout(() => setPhase('done'), 1650)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [reduce])

  if (phase === 'done') return null

  const label = locale === 'en' ? 'Starting…' : 'Iniciando…'

  return (
    <div
      className={`boot-splash boot-splash--${phase}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="boot-splash__glow" aria-hidden="true" />
      <img
        className="boot-splash__icon"
        src="/icons/imac-256.webp"
        alt=""
        width={96}
        height={108}
        aria-hidden="true"
      />
      <p className="boot-splash__name">daviixs</p>
      <p className="boot-splash__label">{label}</p>
      <div className="boot-splash__bar" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}
