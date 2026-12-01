import { dockItems, projects, type Project, type WindowId } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import { AquaIcon, PROJECT_AQUA_ICONS } from './AquaIcon'

type Props = {
  onOpenSection: (id: WindowId) => void
}

function projectHref(project: Project) {
  return project.liveUrl || project.githubUrl || project.frontendUrl || project.backendUrl || '#'
}

export function DesktopIcons({ onOpenSection }: Props) {
  const { t } = useLanguage()
  const labels = Object.fromEntries(t.dock.map((item) => [item.id, item.label])) as Record<
    WindowId,
    string
  >

  return (
    <div className="icones" aria-label="Desktop">
      <div className="icones__lado icones__esquerda">
        <button type="button" className="icone" onClick={() => onOpenSection('changelog')}>
          <span className="icone__art">
            <AquaIcon name="documento" label="changelog.md" />
          </span>
          <span className="icone__nome">changelog.md</span>
        </button>
        {dockItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="icone"
            onClick={() => onOpenSection(item.id)}
          >
            <span className="icone__art">
              <AquaIcon name={item.icon} label={labels[item.id] ?? item.label} />
            </span>
            <span className="icone__nome">{labels[item.id] ?? item.label}</span>
          </button>
        ))}
      </div>

      <div className="icones__lado icones__direita">
        {t.projects.items.map((project, index) => {
          const href = projectHref(project)
          const fallback = PROJECT_AQUA_ICONS[index % PROJECT_AQUA_ICONS.length]
          const isCalendar = projects[index]?.name === 'Seu Calendário Acadêmico'
          const words = t.calendarName.split(' ')
          return (
            <a
              key={project.name}
              className="icone"
              href={href}
              target="_blank"
              rel="noreferrer"
              title={project.description}
            >
              <span className="icone__art">
                {project.icon ? (
                  <img
                    src={project.icon}
                    alt=""
                    aria-hidden="true"
                    title={project.name}
                    width={128}
                    height={128}
                    draggable={false}
                  />
                ) : (
                  <AquaIcon name={fallback} label={project.name} />
                )}
              </span>
              <span className={isCalendar ? 'icone__nome icone__nome--wrap' : 'icone__nome'}>
                {isCalendar ? (
                  <>
                    {words.slice(0, -1).join(' ')}
                    <br />
                    {words.at(-1)}
                  </>
                ) : (
                  project.name
                )}
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
