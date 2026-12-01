import { useEffect, useState } from 'react'
import { isMuted, playSound, setMuted, unlockAudio } from '../audio/systemSounds'
import { dockItems, type WindowId } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import type { Locale } from '../i18n/translations'
import { AquaIcon } from './AquaIcon'

type Props = {
  appTitle: string
  desktopMode: boolean
  onOpen: (id: WindowId) => void
  onCloseActive: () => void
  onMaximizeActive: () => void
  onShowAll: () => void
  onArrange: () => void
}

export function MenuBar({
  appTitle,
  desktopMode,
  onOpen,
  onCloseActive,
  onMaximizeActive,
  onShowAll,
  onArrange,
}: Props) {
  const { locale, setLocale, t } = useLanguage()
  const [clock, setClock] = useState('')
  const [openMenu, setOpenMenu] = useState<'apple' | 'ir' | 'janela' | null>(null)
  const [soundOn, setSoundOn] = useState(() => !isMuted())
  const labels = Object.fromEntries(t.dock.map((item) => [item.id, item.label])) as Record<
    WindowId,
    string
  >

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const weekday = d
        .toLocaleDateString(locale, { weekday: 'short' })
        .replace('.', '')
      const time = d.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
      })
      setClock(`${weekday} ${time}`)
    }
    tick()
    const id = window.setInterval(tick, 20000)
    return () => window.clearInterval(id)
  }, [locale])

  useEffect(() => {
    const close = () => setOpenMenu(null)
    window.addEventListener('blur', close)
    return () => window.removeEventListener('blur', close)
  }, [])

  return (
    <header className="menubar">
      <nav className="menu menu--apple" aria-label="Apple">
        <button
          type="button"
          className="marca-btn"
          aria-expanded={openMenu === 'apple'}
          aria-controls="m-apple"
          aria-label="Apple"
          onClick={() => setOpenMenu((m) => (m === 'apple' ? null : 'apple'))}
        >
          <AquaIcon name="imac" label="Apple" className="menubar__icon" />
        </button>
        <ul id="m-apple" hidden={openMenu !== 'apple'}>
          <li>
            <button
              type="button"
              onClick={() => {
                void unlockAudio()
                onOpen('mac')
                setOpenMenu(null)
              }}
            >
              {t.menus.aboutThisMac}
            </button>
          </li>
          <li className="sep" role="separator" />
          <li>
            <button
              type="button"
              className={soundOn ? 'com-check' : undefined}
              onClick={() => {
                void unlockAudio()
                const next = !soundOn
                setSoundOn(next)
                setMuted(!next)
                if (next) playSound('tick')
                setOpenMenu(null)
              }}
            >
              {t.menus.systemSound}
            </button>
          </li>
        </ul>
      </nav>
      <span className="app" aria-hidden="true">
        {appTitle}
      </span>

      <nav className="menu" aria-label={t.menus.go}>
        <button
          type="button"
          aria-expanded={openMenu === 'ir'}
          aria-controls="m-ir"
          onClick={() => setOpenMenu((m) => (m === 'ir' ? null : 'ir'))}
        >
          {t.menus.go}
        </button>
        <ul id="m-ir" hidden={openMenu !== 'ir'}>
          {dockItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  onOpen(item.id)
                  setOpenMenu(null)
                }}
              >
                {labels[item.id] ?? item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {desktopMode && (
        <nav className="menu" aria-label={t.menus.window}>
          <button
            type="button"
            aria-expanded={openMenu === 'janela'}
            aria-controls="m-janela"
            onClick={() => setOpenMenu((m) => (m === 'janela' ? null : 'janela'))}
          >
            {t.menus.window}
          </button>
          <ul id="m-janela" hidden={openMenu !== 'janela'}>
            <li>
              <button
                type="button"
                onClick={() => {
                  onCloseActive()
                  setOpenMenu(null)
                }}
              >
                {t.menus.closeWindow}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onMaximizeActive()
                  setOpenMenu(null)
                }}
              >
                {t.menus.maximize}
              </button>
            </li>
            <li className="sep" role="separator" />
            <li>
              <button
                type="button"
                onClick={() => {
                  onShowAll()
                  setOpenMenu(null)
                }}
              >
                {t.menus.showAll}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  onArrange()
                  setOpenMenu(null)
                }}
              >
                {t.menus.arrange}
              </button>
            </li>
          </ul>
        </nav>
      )}

      <div className="lang-switch" role="group" aria-label={t.languageLabel}>
        {(
          [
            ['pt-BR', 'PT'],
            ['en', 'EN'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={locale === value}
            aria-label={`${t.languageLabel}: ${label}`}
            className={locale === value ? 'ativa' : undefined}
            onClick={() => setLocale(value as Locale)}
          >
            {label}
          </button>
        ))}
      </div>

      <span className="relogio" aria-hidden="true">
        {clock}
      </span>
    </header>
  )
}
