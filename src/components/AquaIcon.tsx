type Props = {
  name: string
  label: string
  className?: string
}

/** Ícones Aqua (objetos estilo macOS clássico + apps Panther). */
const WEBP: Record<string, { src: string; src2x: string }> = {
  imac: { src: '/icons/imac-128.webp', src2x: '/icons/imac-256.webp' },
  pasta: { src: '/icons/pasta-128.webp', src2x: '/icons/pasta-256.webp' },
  terminal: { src: '/icons/terminal-128.webp', src2x: '/icons/terminal-256.webp' },
  documento: { src: '/icons/documento-128.webp', src2x: '/icons/documento-256.webp' },
  mouse: { src: '/icons/mouse-128.webp', src2x: '/icons/mouse-256.webp' },
  cd: { src: '/icons/cd-128.webp', src2x: '/icons/cd-256.webp' },
  disco: { src: '/icons/disco-128.webp', src2x: '/icons/disco-256.webp' },
  ibook: { src: '/icons/ibook-128.webp', src2x: '/icons/ibook-256.webp' },
  lixeira: { src: '/icons/lixeira-128.webp', src2x: '/icons/lixeira-256.webp' },
}

const PNG: Record<string, string> = {
  mail: '/icons/app-mail.png',
  ichat: '/icons/app-ichat.png',
  safari: '/icons/app-safari.png',
  preview: '/icons/app-preview.png',
  itunes: '/icons/app-itunes.png',
  calculator: '/icons/app-calculator.png',
  'script-editor': '/icons/app-script-editor.png',
  'keychain-access': '/icons/app-keychain-access.png',
  grab: '/icons/app-grab.png',
  'font-book': '/icons/app-font-book.png',
  'address-book': '/icons/app-address-book.png',
  'applications-folder': '/icons/folder-applications-folder.png',
  'documents-folder': '/icons/folder-documents-folder.png',
  'generic-folder': '/icons/folder-generic-folder.png',
  'desktop-folder': '/icons/folder-desktop-folder.png',
  'home-folder': '/icons/folder-home-folder.png',
  'system-folder': '/icons/folder-system-folder.png',
}

export const PROJECT_AQUA_ICONS = [
  'safari',
  'preview',
  'itunes',
  'calculator',
  'script-editor',
  'keychain-access',
  'grab',
  'font-book',
  'address-book',
  'applications-folder',
  'documents-folder',
  'ibook',
  'cd',
  'disco',
] as const

export function AquaIcon({ name, label, className = '' }: Props) {
  const webp = WEBP[name]
  if (webp) {
    return (
      <img
        className={className}
        src={webp.src}
        srcSet={`${webp.src} 1x, ${webp.src2x} 2x`}
        alt=""
        aria-hidden="true"
        title={label}
        width={128}
        height={128}
        draggable={false}
      />
    )
  }

  const png = PNG[name] ?? PNG['generic-folder']
  return (
    <img
      className={className}
      src={png}
      alt=""
      aria-hidden="true"
      title={label}
      width={128}
      height={128}
      draggable={false}
    />
  )
}
