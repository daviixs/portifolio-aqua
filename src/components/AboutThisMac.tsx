import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { ImacStage } from './ImacStage'

export function AboutThisMac() {
  const { t } = useLanguage()
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <div className="mac-about">
      <ImacStage reducedMotion={reducedMotion} />
      {!reducedMotion ? <p className="mac-dica">{t.mac.hint}</p> : null}
      <p className="mac-nome">{t.mac.name}</p>
      <p className="mac-versao">{t.mac.version}</p>
      <dl className="ficha-mac mac-ficha">
        {t.mac.specs.map((row) => (
          <div key={row.label} style={{ display: 'contents' }}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mac-c">{t.mac.copyright}</p>
    </div>
  )
}
