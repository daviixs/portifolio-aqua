import { useCallback, useEffect, useMemo, useState } from 'react'
import { playSound, unlockAudio } from './audio/systemSounds'
import { AboutThisMac } from './components/AboutThisMac'
import { BootSplash } from './components/BootSplash'
import { DesktopIcons } from './components/DesktopIcons'
import { DesktopMarquee } from './components/DesktopMarquee'
import { Dock } from './components/Dock'
import { GithubSkyline } from './components/GithubSkyline'
import { MenuBar } from './components/MenuBar'
import { TechList } from './components/TechText'
import { Window } from './components/Window'
import { dockItems, profile, type WindowId } from './data/content'
import { useLanguage } from './i18n/LanguageContext'

const ALL_WINDOWS: WindowId[] = [
  'sobre',
  'mac',
  'changelog',
  'projetos',
  'experiencia',
  'stack',
  'posts',
  'depoimentos',
  'contato',
]

const DEFAULT_OPEN: WindowId[] = ['experiencia', 'sobre']

const LAYOUT: Record<WindowId, { x: number; y: number; w: string }> = {
  sobre: { x: 52, y: 4, w: '560px' },
  mac: { x: 36, y: 10, w: '400px' },
  changelog: { x: 36, y: 8, w: '620px' },
  projetos: { x: 14, y: 2, w: '640px' },
  experiencia: { x: 12, y: 4, w: '560px' },
  stack: { x: 24, y: 8, w: '620px' },
  posts: { x: 28, y: 8, w: '640px' },
  depoimentos: { x: 38, y: 14, w: '560px' },
  contato: { x: 40, y: 20, w: '480px' },
}

function useDesktopMode() {
  const [desktopMode, setDesktopMode] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px)')
    const sync = () => setDesktopMode(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('area', desktopMode)
    return () => document.documentElement.classList.remove('area')
  }, [desktopMode])

  return desktopMode
}

export default function App() {
  const { t, locale } = useLanguage()
  const desktopMode = useDesktopMode()
  const [open, setOpen] = useState<Set<WindowId>>(() => new Set(DEFAULT_OPEN))
  const [active, setActive] = useState<WindowId>('experiencia')
  const [, setZCounter] = useState(20)
  const [zMap, setZMap] = useState<Partial<Record<WindowId, number>>>({})
  const [maximized, setMaximized] = useState<Partial<Record<WindowId, boolean>>>({})
  const [positions, setPositions] = useState<
    Partial<Record<WindowId, { left: number; top: number }>>
  >({})

  const focus = useCallback((id: WindowId) => {
    setActive(id)
    setZCounter((z) => {
      const next = z + 1
      setZMap((m) => ({ ...m, [id]: next }))
      return next
    })
  }, [])

  const openWindow = useCallback(
    (id: WindowId) => {
      void unlockAudio()
      playSound(open.has(id) ? 'tick' : 'open')
      setOpen((prev) => new Set(prev).add(id))
      setMaximized((m) => ({ ...m, [id]: false }))
      focus(id)
    },
    [focus, open],
  )

  const closeWindow = useCallback(
    (id: WindowId) => {
      void unlockAudio()
      playSound('close')
      setOpen((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
      setMaximized((m) => ({ ...m, [id]: false }))
      setActive((current) => {
        if (current !== id) return current
        const remaining = dockItems
          .map((d) => d.id)
          .concat('changelog' as WindowId, 'mac' as WindowId)
          .filter((w) => w !== id && open.has(w))
        return remaining[remaining.length - 1] ?? 'sobre'
      })
    },
    [open],
  )

  useEffect(() => {
    if (!desktopMode) {
      setOpen(new Set(ALL_WINDOWS.filter((id) => id !== 'mac')))
      setPositions({})
      setMaximized({})
      return
    }
    setOpen(new Set(DEFAULT_OPEN))
    const hash = decodeURIComponent(location.hash.slice(1)) as WindowId
    if (hash && t.windows[hash]) {
      setOpen((prev) => new Set(prev).add(hash))
      setActive(hash)
    }
  }, [desktopMode, t.windows])

  useEffect(() => {
    const onHash = () => {
      const hash = decodeURIComponent(location.hash.slice(1)) as WindowId
      if (hash && t.windows[hash]) openWindow(hash)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [openWindow, t.windows])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && desktopMode && active) closeWindow(active)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, closeWindow, desktopMode])

  const appTitle = useMemo(() => t.windows[active] ?? 'davixs', [active, t.windows])

  const windowProps = (id: WindowId) => ({
    id,
    title: t.windows[id],
    active: active === id,
    open: open.has(id),
    desktopMode,
    maximized: !!maximized[id],
    styleVars: {
      ['--x' as string]: LAYOUT[id].x,
      ['--y' as string]: LAYOUT[id].y,
      ['--w' as string]: LAYOUT[id].w,
    },
    onFocus: () => focus(id),
    onClose: () => closeWindow(id),
    onMinimize: () => closeWindow(id),
    onToggleMaximize: () => setMaximized((m) => ({ ...m, [id]: !m[id] })),
    onMove: (left: number, top: number) =>
      setPositions((p) => ({ ...p, [id]: { left, top } })),
    zIndex: zMap[id] ?? 10,
    position: positions[id] ?? null,
  })

  return (
    <>
      <BootSplash />
      <MenuBar
        appTitle={appTitle}
        desktopMode={desktopMode}
        onOpen={openWindow}
        onCloseActive={() => active && closeWindow(active)}
        onMaximizeActive={() =>
          active && setMaximized((m) => ({ ...m, [active]: !m[active] }))
        }
        onShowAll={() => {
          setOpen(new Set(ALL_WINDOWS.filter((id) => id !== 'mac')))
        }}
        onArrange={() => setPositions({})}
      />

      <div className="app-shell">
      <main className="desktop" id="desktop">
        <DesktopMarquee enabled={desktopMode} />
        <DesktopIcons onOpenSection={openWindow} />

        {desktopMode ? (
          <Window {...windowProps('mac')} className="mac" contentClassName="mac-jc">
            <AboutThisMac />
          </Window>
        ) : null}

        <Window {...windowProps('sobre')} contentClassName="sobre">
          <figure className="foto">
            <img src={profile.avatar} alt={t.about.photoAlt} width={400} height={400} />
          </figure>
          <div className="sobre__texto">
            <p className="arroba">{profile.handle}</p>
            <h1>{profile.name}</h1>
            <p className="lead">{t.profile.bio}</p>
            <p className="lead" style={{ color: 'var(--cor-texto-suave)', fontSize: 13 }}>
              {t.profile.bioExtra}
            </p>
            <dl className="ficha-mac">
              <dt>{t.about.work}</dt>
              <dd>{t.profile.work}</dd>
              <dt>{t.about.study}</dt>
              <dd>{t.profile.study}</dd>
              <dt>{t.about.role}</dt>
              <dd>{t.profile.role}</dd>
              <dt>GitHub</dt>
              <dd>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  {profile.handle}
                </a>
              </dd>
              <dt>LinkedIn</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/davi-xavier-silva
                </a>
              </dd>
              <dt>{t.about.email}</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </dl>
            <div style={{ marginTop: 14 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openWindow('projetos')}
              >
                {t.about.cta} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <div className="servicos">
            {t.services.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </Window>

        <Window {...windowProps('changelog')} contentClassName="branco texto">
          <section className="knowledge-block">
            <h2 className="knowledge-heading">{t.knowledge.heading}</h2>
            {t.knowledge.areas.map((area) => (
              <div key={area.title} className="knowledge-item">
                <h3>{area.title}</h3>
                <p>
                  <span aria-hidden="true">→</span> {area.items}
                </p>
              </div>
            ))}
          </section>

          <section className="skyline-block">
            <h3>GitHub · @{profile.handle.replace('@', '')}</h3>
            <GithubSkyline locale={locale} />
          </section>
        </Window>

        <Window {...windowProps('projetos')}>
          <ul className="lista-projetos">
            {t.projects.items.map((project) => (
              <li key={project.name}>
                {project.preview ? (
                  <div className="proj-preview">
                    <img
                      src={project.preview}
                      alt={`Preview de ${project.name}`}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        const frame = event.currentTarget.closest('.proj-preview')
                        if (frame instanceof HTMLElement) frame.hidden = true
                      }}
                    />
                  </div>
                ) : null}
                {project.icon ? (
                  <img
                    className="proj-logo"
                    src={project.icon}
                    alt=""
                    width={42}
                    height={42}
                    aria-hidden="true"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 8,
                      background: 'linear-gradient(#6eb0ff,#1f5fb8)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.4)',
                    }}
                  />
                )}
                <div>
                  <h3>
                    {project.name}
                    {project.badge ? (
                      <span className="proj-badge">{project.badge}</span>
                    ) : null}
                  </h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="proj-links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  )}
                  {project.frontendUrl && (
                    <a href={project.frontendUrl} target="_blank" rel="noreferrer">
                      Front ↗
                    </a>
                  )}
                  {project.backendUrl && (
                    <a href={project.backendUrl} target="_blank" rel="noreferrer">
                      API ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 10, fontSize: 13 }}>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {t.projects.seeAll}
            </a>
          </p>
        </Window>

        <Window {...windowProps('experiencia')} contentClassName="sem-pad">
          <div className="term">
            <div>
              <span className="prompt">[localhost:~] davi%</span>{' '}
              <span className="cmd">cat {t.experience.file}</span>
            </div>
            {t.experience.items.map((item, index) => (
              <div className="bloco" key={`${item.company}-${item.title}`}>
                <div>
                  {index + 1}. <span className="empresa">{item.company}</span>
                </div>
                <div className="cargo">{item.title}</div>
                <div className="data">{item.date}</div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <TechList
                  technologies={item.technologies}
                  label={t.experience.technologies}
                />
              </div>
            ))}
            <div>
              <span className="prompt">[localhost:~] davi%</span>{' '}
              <span className="caret" aria-hidden="true" />
            </div>
          </div>
        </Window>

        <Window {...windowProps('stack')}>
          <p className="stack-intro">{t.stack.intro}</p>
          <div className="stack-categories">
            {t.stack.categories.map((category) => (
              <section key={category.title} className="stack-category">
                <h3>{category.title}</h3>
                <ul className="stack-grid">
                  {category.items.map((tech) => (
                    <li key={tech.name} className="stack-item">
                      <img src={tech.icon} alt="" width={40} height={40} />
                      <span>{tech.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Window>

        <Window {...windowProps('posts')}>
          <p className="posts-intro">{t.posts.intro}</p>
          <div className="posts-grid">
            {t.posts.items.map((post) => (
              <article className="post-card" key={post.title}>
                <header className="post-card__head">
                  <img src={profile.avatar} alt="" width={42} height={42} />
                  <div>
                    <strong>{profile.name}</strong>
                    <span>{post.time} · LinkedIn</span>
                  </div>
                </header>
                <h3>{post.title}</h3>
                <p>{post.text}</p>
                <div className="post-card__gallery">
                  {post.images.map((src) => (
                    <img key={src} src={src} alt="" loading="lazy" />
                  ))}
                </div>
                <footer className="post-card__stats">
                  <span>
                    {post.likes} {t.posts.likes}
                  </span>
                  <span>
                    {post.comments} {t.posts.comments}
                  </span>
                  <span>
                    {post.reposts} {t.posts.reposts}
                  </span>
                </footer>
              </article>
            ))}
          </div>
          <p className="mais">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {t.posts.seeLinkedIn}
            </a>
          </p>
        </Window>

        <Window {...windowProps('depoimentos')} className="nota">
          <div className="depoimentos-grid">
            {t.testimonials.items.map((item) => (
              <article className="depoimento" key={item.name}>
                <img src={item.image} alt="" width={56} height={56} />
                <div>
                  <blockquote>“{item.quote}”</blockquote>
                  <p className="meta">
                    <strong>{item.name}</strong> — {item.role} {t.testimonials.connector}{' '}
                    {item.company}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Window>

        <Window {...windowProps('contato')}>
          <div className="contato-box">
            <p>{t.contact.blurb}</p>
            <a className="grande" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="socials">
              <a className="btn btn-primary" href={profile.cvUrl} download>
                {t.contact.downloadCv}
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </Window>
      </main>
      </div>

      <Dock
        activeId={active}
        openIds={desktopMode ? open : new Set(dockItems.map((d) => d.id))}
        onOpen={openWindow}
      />
    </>
  )
}
