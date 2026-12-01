type IconProps = {
  label: string
  idPrefix?: string
}

export function SectionIcon({
  icon,
  label,
  idPrefix = 'dock',
}: IconProps & { icon: string }) {
  const gid = (name: string) => `${idPrefix}-${name}`

  switch (icon) {
    case 'imac':
      return (
        <svg viewBox="0 0 64 64" role="img" aria-label={label}>
          <defs>
            <linearGradient id={gid('home')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5ec8ff" />
              <stop offset="1" stopColor="#2878f0" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="14" fill={`url(#${gid('home')})`} />
          <path
            d="M14 31.5L32 16l18 15.5v19a3.5 3.5 0 0 1-3.5 3.5h-29A3.5 3.5 0 0 1 14 50.5z"
            fill="#ffffff"
          />
          <path
            d="M10.5 31.5L30 14.8a3 3 0 0 1 4 0l19.5 16.7"
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="27" y="37" width="10" height="17" rx="2" fill="#2878f0" />
          <circle cx="34.5" cy="45.5" r="1.2" fill="#ffffff" />
        </svg>
      )
    case 'folder':
      return (
        <svg viewBox="0 0 64 64" role="img" aria-label={label}>
          <defs>
            <linearGradient id={gid('projects')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffd86b" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="14" fill={`url(#${gid('projects')})`} />
          <path d="M9 20a5 5 0 0 1 5-5h14l5 6h21a4 4 0 0 1 4 4v4H9z" fill="#ffe8a3" />
          <path d="M9 27h49l-4 23a5 5 0 0 1-4.9 4H14a5 5 0 0 1-4.9-4z" fill="#fff5cf" />
          <rect x="18" y="34" width="11" height="10" rx="2" fill="#f5ad17" />
          <rect x="34" y="34" width="11" height="10" rx="2" fill="#f5ad17" />
          <rect x="18" y="47" width="27" height="3" rx="1.5" fill="#e7b94d" />
        </svg>
      )
    case 'terminal':
      return (
        <svg viewBox="0 0 64 64" role="img" aria-label={label}>
          <rect width="64" height="64" rx="14" fill="#18181b" />
          <path
            d="M18 24l10 8-10 8"
            fill="none"
            stroke="#7adf6a"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M32 40h16" stroke="#7adf6a" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    case 'note':
      return (
        <svg viewBox="0 0 64 64" role="img" aria-label={label}>
          <defs>
            <linearGradient id={gid('note')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe56a" />
              <stop offset="1" stopColor="#f0c21a" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="14" fill={`url(#${gid('note')})`} />
          <rect x="16" y="14" width="32" height="36" rx="3" fill="#fff7c2" />
          <path
            d="M22 24h20M22 32h20M22 40h12"
            fill="none"
            stroke="#c9a512"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'mail':
      return (
        <svg viewBox="0 0 64 64" role="img" aria-label={label}>
          <defs>
            <linearGradient id={gid('contact')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5de0ff" />
              <stop offset="1" stopColor="#2774e8" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="14" fill={`url(#${gid('contact')})`} />
          <rect x="9" y="17" width="46" height="32" rx="5" fill="#ffffff" />
          <path
            d="M10 21l22 17 22-17"
            fill="none"
            stroke="#b9d9f8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M11 46l14-11" fill="none" stroke="#d7e9fa" strokeWidth="2" strokeLinecap="round" />
          <path d="M53 46L39 35" fill="none" stroke="#d7e9fa" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'doc':
      return (
        <svg viewBox="0 0 64 64" role="img" aria-label={label}>
          <defs>
            <linearGradient id={gid('doc')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#d7e3f4" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="14" fill={`url(#${gid('doc')})`} />
          <path d="M18 10h20l12 12v32a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="#f8fbff" stroke="#8aa0bd" strokeWidth="2" />
          <path d="M38 10v12h12" fill="#e8eef8" stroke="#8aa0bd" strokeWidth="2" />
          <path d="M22 30h20M22 38h20M22 46h12" stroke="#9eb0c8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

const PROJECT_COLORS = [
  ['#7c5cff', '#4f46e5'],
  ['#22d3ee', '#0284c7'],
  ['#34d399', '#059669'],
  ['#fb7185', '#e11d48'],
  ['#fbbf24', '#d97706'],
  ['#a78bfa', '#7c3aed'],
  ['#38bdf8', '#2563eb'],
]

export function ProjectIcon({
  name,
  index,
  idPrefix = 'proj',
}: {
  name: string
  index: number
  idPrefix?: string
}) {
  const [from, to] = PROJECT_COLORS[index % PROJECT_COLORS.length]
  const gid = `${idPrefix}-${index}`
  const letter = name.trim().charAt(0).toUpperCase() || 'A'

  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={name}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${gid})`} />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="28"
        fontWeight="800"
      >
        {letter}
      </text>
    </svg>
  )
}
