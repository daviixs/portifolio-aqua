import { dockItems, projects, type Project, type WindowId } from '../data/content'
import { useLanguage } from '../i18n/LanguageContext'
import { AquaIcon, PROJECT_AQUA_ICONS } from './AquaIcon'

type Props = {
  onOpenSection: (id: WindowId) => void
}

function projectHref(project: Project) {
  return project.liveUrl || project.githubUrl || project.frontendUrl || project.backendUrl || '#'
}

function SectionIcon({
  id,
  label,
  icon,
  onOpen,
}: {
  id: WindowId
  label: string
  icon: string
  onOpen: (id: WindowId) => void
}) {
  return (
    <button type="button" className="icone" onClick={() => onOpen(id)}>
      <span className="icone__art">
        <AquaIcon name={icon} label={label} />
      </span>
      <span className="icone__nome">{label}</span>
    </button>
  )
}

function ProjectIcon({
  project,
  index,
  calendarName,
}: {
  project: Project
  index: number
  calendarName: string
}) {
  const href = projectHref(project)
  const fallback = PROJECT_AQUA_ICONS[index % PROJECT_AQUA_ICONS.length]
  const isCalendar = project.name === 'Seu Calendário Acadêmico'
  const words = calendarName.split(' ')

  return (
    <a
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
}

export function DesktopIcons({ onOpenSection }: Props) {
  const { t } = useLanguage()
  const labels = Object.fromEntries(t.dock.map((item) => [item.id, item.label])) as Record<
    WindowId,
    string
  >

  const leftStack = dockItems.filter((item) => item.id !== 'depoimentos' && item.id !== 'contato')
  const depoimentos = dockItems.find((item) => item.id === 'depoimentos')!
  const contato = dockItems.find((item) => item.id === 'contato')!

  const projectItems = t.projects.items.map((project, index) => ({
    project,
    index,
    source: projects[index],
  }))
  const rightStack = projectItems.filter(
    ({ source }) => source?.name !== 'Chat It' && source?.name !== 'GuardaZap',
  )
  const chatIt = projectItems.find(({ source }) => source?.name === 'Chat It')
  const guardaZap = projectItems.find(({ source }) => source?.name === 'GuardaZap')

  return (
    <div className="icones" aria-label="Desktop">
      <div className="icones__lado icones__esquerda">
        <button type="button" className="icone" onClick={() => onOpenSection('changelog')}>
          <span className="icone__art">
            <AquaIcon name="documento" label="changelog.md" />
          </span>
          <span className="icone__nome">changelog.md</span>
        </button>
        {leftStack.map((item) => (
          <SectionIcon
            key={item.id}
            id={item.id}
            label={labels[item.id] ?? item.label}
            icon={item.icon}
            onOpen={onOpenSection}
          />
        ))}
        <div className="icones__par">
          <SectionIcon
            id={depoimentos.id}
            label={labels.depoimentos ?? depoimentos.label}
            icon={depoimentos.icon}
            onOpen={onOpenSection}
          />
          <SectionIcon
            id={contato.id}
            label={labels.contato ?? contato.label}
            icon={contato.icon}
            onOpen={onOpenSection}
          />
        </div>
      </div>

      <div className="icones__lado icones__direita">
        {rightStack.map(({ project, index }) => (
          <ProjectIcon
            key={project.name}
            project={project}
            index={index}
            calendarName={t.calendarName}
          />
        ))}
        {chatIt && guardaZap ? (
          <div className="icones__par">
            <ProjectIcon
              project={chatIt.project}
              index={chatIt.index}
              calendarName={t.calendarName}
            />
            <ProjectIcon
              project={guardaZap.project}
              index={guardaZap.index}
              calendarName={t.calendarName}
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
