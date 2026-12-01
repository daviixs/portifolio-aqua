const TECH_ICONS: Record<string, string> = {
  'React Native': '/icons/tech/reactnative.svg',
  'GitHub Actions': '/icons/tech/githubactions.svg',
  'Claude Code': '/icons/tech/claude.png',
  'Prisma ORM': '/icons/tech/prisma.png',
  'Tailwind CSS': '/icons/tech/tailwind.png',
  'Google Maps': '/icons/tech/googlemaps.svg',
  TypeScript: '/icons/tech/typescript.png',
  PostgreSQL: '/icons/tech/postgresql.png',
  Cloudflare: '/icons/tech/cloudflare.svg',
  'Socket.IO': '/icons/tech/socketio.svg',
  WebSockets: '/icons/tech/websocket.svg',
  'Next.js': '/icons/tech/nextjs.svg',
  'Node.js': '/icons/tech/nodejs.png',
  FastAPI: '/icons/tech/fastapi.svg',
  NestJS: '/icons/tech/nestjs.png',
  Python: '/icons/tech/python.svg',
  Docker: '/icons/tech/docker.png',
  Cursor: '/icons/tech/cursor.svg',
  Codex: '/icons/tech/codex.svg',
  Expo: '/icons/tech/expo.svg',
  React: '/icons/tech/reactjs.png',
  JWT: '/icons/tech/jwt.svg',
  'REST APIs': '/icons/tech/rest.svg',
  AWS: '/icons/tech/aws.svg',
}

type Props = {
  technologies: string[]
  label?: string
}

export function TechList({ technologies, label = 'Tecnologias:' }: Props) {
  return (
    <div className="tech-list">
      <span className="tech-list__label">{label}</span>
      <ul className="tech-list__items">
        {technologies.map((name) => (
          <li key={name} className="tech-chip">
            <span>{name}</span>
            {TECH_ICONS[name] ? (
              <img src={TECH_ICONS[name]} alt="" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
