type IconProps = { className?: string }

export function IconImac({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="34" rx="4" fill="#d9e6f5" stroke="#2f5f98" strokeWidth="2" />
      <rect x="12" y="12" width="40" height="24" rx="2" fill="#1b3f74" />
      <rect x="24" y="44" width="16" height="4" fill="#ececec" />
      <rect x="16" y="48" width="32" height="5" rx="1" fill="#c9c9c9" />
      <circle cx="48" cy="39" r="1.5" fill="#6aa0e0" />
    </svg>
  )
}

export function IconFolder({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M10 20c0-2 1.5-3.5 3.5-3.5H24l4 4h22.5c2 0 3.5 1.5 3.5 3.5v24c0 2-1.5 3.5-3.5 3.5h-37C11.5 51.5 10 50 10 48V20z"
        fill="#f2c04a"
        stroke="#b07a12"
        strokeWidth="2"
      />
      <path d="M10 26h44v22c0 2-1.5 3.5-3.5 3.5h-37C11.5 51.5 10 50 10 48V26z" fill="#ffd76a" />
    </svg>
  )
}

export function IconTerminal({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="10" width="48" height="42" rx="6" fill="#2c2c2c" stroke="#111" strokeWidth="2" />
      <rect x="12" y="16" width="40" height="30" rx="2" fill="#101010" />
      <path d="M18 24l8 6-8 6" stroke="#7adf6a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M30 36h14" stroke="#7adf6a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function IconNote({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="14" y="8" width="36" height="48" rx="3" fill="#fef49c" stroke="#c9b23d" strokeWidth="2" />
      <path d="M22 20h20M22 28h20M22 36h14" stroke="#8a7a20" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconMail({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="16" width="48" height="34" rx="4" fill="#f4f4f4" stroke="#777" strokeWidth="2" />
      <path d="M10 18l22 16L54 18" stroke="#3b8ee6" strokeWidth="3" fill="none" />
      <path d="M10 48l16-14M54 48L38 34" stroke="#999" strokeWidth="2" fill="none" />
    </svg>
  )
}

export function dockIcon(name: string, className = 'icone-svg') {
  switch (name) {
    case 'imac':
      return <IconImac className={className} />
    case 'folder':
      return <IconFolder className={className} />
    case 'terminal':
      return <IconTerminal className={className} />
    case 'note':
      return <IconNote className={className} />
    case 'mail':
      return <IconMail className={className} />
    default:
      return <IconFolder className={className} />
  }
}
