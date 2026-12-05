import {
  experiences as experiencesPt,
  knowledgeAreas as knowledgeAreasPt,
  posts as postsPt,
  profile as profilePt,
  projects as projectsPt,
  services as servicesPt,
  techCategories as techCategoriesPt,
  testimonials as testimonialsPt,
  type Experience,
  type Post,
  type Project,
  type TechCategory,
  type Testimonial,
  type WindowId,
} from '../data/content'

export type Locale = 'pt-BR' | 'en'

export type Translation = {
  meta: { title: string; description: string }
  languageLabel: string
  menus: {
    go: string
    window: string
    closeWindow: string
    maximize: string
    showAll: string
    arrange: string
    aboutThisMac: string
    systemSound: string
  }
  windows: Record<WindowId, string>
  dock: { id: WindowId; label: string }[]
  profile: {
    role: string
    work: string
    study: string
    bio: string
    bioExtra: string
  }
  about: {
    photoAlt: string
    work: string
    study: string
    role: string
    email: string
    cta: string
  }
  services: string[]
  knowledge: {
    heading: string
    areas: { title: string; items: string }[]
  }
  stack: {
    intro: string
    categories: TechCategory[]
  }
  projects: {
    items: Project[]
    seeAll: string
  }
  experience: {
    items: Experience[]
    file: string
    technologies: string
  }
  posts: {
    intro: string
    items: Post[]
    likes: string
    comments: string
    reposts: string
    seeLinkedIn: string
  }
  testimonials: {
    items: Testimonial[]
    connector: string
  }
  contact: {
    blurb: string
    downloadCv: string
  }
  mac: {
    hint: string
    name: string
    version: string
    specs: { label: string; value: string }[]
    copyright: string
  }
  calendarName: string
}

const experiencesEn: Experience[] = [
  {
    title: 'Full Stack Developer',
    company: 'Grid360',
    date: 'May 2026 – Present',
    points: [
      'Evolved a health and fitness platform with more than 1,000 users, including refactoring about 90% of the architecture and interfaces with React Native, TypeScript, and Expo, prioritizing modularity, reusable components, and maintainability.',
      'Built mobile map features, including route planning over real roads, elevation profiles, saved routes, and real-time activity tracking.',
      'Implemented native iOS and Android integrations, including Live Activities and HealthKit, to show workout progress and sync health data, increasing conversion by 10%.',
      'Developed web platform features with Next.js and TypeScript, including landing page, plans, subscriptions, and navigation, plus APIs with Python and FastAPI.',
      'Used Codex, Claude Code, and Cursor to speed up implementation and refactoring, delivering features up to 3x faster and cutting development cycles from 1–2 weeks to 2–3 days. Built CI/CD pipelines with GitHub Actions and Cloudflare deploys, automating builds, checks, and releases.',
    ],
    technologies: experiencesPt[0].technologies,
  },
  {
    title: 'Full Stack Development Intern',
    company: 'Zeine / NOAH Entregas',
    date: 'Aug 2025 – Oct 2025',
    points: [
      'Built REST APIs with NestJS for delivery fee calculation, route optimization, and external service integrations, helping reduce response time by about 40%.',
      'Optimized PostgreSQL through indexing, join reviews, and query restructuring, achieving performance gains of up to 50%.',
      'Developed operational dashboards with React and Tailwind CSS, integrating Google Maps into delivery planning. The NOAH Entregas app showed up to 30% shorter average delivery times in internal tests.',
      'Built REST APIs with NestJS and TypeScript for courier registration and management, using PostgreSQL and Prisma ORM, supporting 100+ couriers.',
      'Implemented real-time delivery request notifications with WebSockets and Socket.IO, reducing communication time between the platform and couriers by 10%.',
      'Integrated courier availability, request, and order-update flows, helping reduce request processing time by 15%.',
    ],
    technologies: experiencesPt[1].technologies,
  },
]

const projectsEn: Project[] = [
  {
    ...projectsPt[0],
    badge: 'I work here',
    description:
      'Health and fitness platform with mobile and web apps: real-road routes, elevation, Live Activities, HealthKit, plans, and subscriptions.',
  },
  {
    ...projectsPt[1],
    description:
      'macOS SwiftUI app that turns Obsidian notes into study cards with written answers, LLM grading, and spaced repetition (Anki SM-2).',
  },
  {
    ...projectsPt[2],
    description:
      'Local-first focus app with Pomodoro, tasks, projects, reports, and webhooks. React + Fastify + SQLite.',
  },
  {
    ...projectsPt[3],
    description:
      'Turns your phone into a wireless mouse and keyboard for Mac/PC over local Wi-Fi, with an Expo app and a Rust agent.',
  },
  {
    ...projectsPt[4],
    description:
      'Bio links platform with a customizable page, modern design, and simple link management.',
  },
  {
    ...projectsPt[5],
    description:
      'Secret Santa draws with wishlist, unique code, organizer approval, and results by email.',
  },
  {
    ...projectsPt[6],
    name: 'Your Academic Calendar',
    description:
      'Academic management with unified deadlines, notices, and schedules, plus email reminders.',
  },
  {
    ...projectsPt[7],
    description:
      'Smart chat scheduling: the user picks a service, enters details, and confirms a time slot.',
  },
  {
    ...projectsPt[8],
    description:
      'Imports WhatsApp chats from PDF, structures messages, and supports search by term, author, or date.',
  },
]

const postsEn: Post[] = [
  {
    ...postsPt[0],
    title: 'Resend + Replit Hackathon Champions',
    time: '1 wk',
    text: `Resend + Replit Hackathon Champions! 🏆

Last weekend I went to São Paulo and won 1st place at the Resend and Replit Hackathon with my teammates Sthefano Bortolatto, Igor Stefano, and Lucas Mesquita.

The idea was simple: arrive with a problem or idea and leave with a working published app. We built Pettsy, a mobile app that helps pet sitters in São Paulo.

I'm incredibly proud of what we built in such a short time. Bring on the next challenges.`,
  },
  {
    ...postsPt[1],
    title: '3rd place at the FATEC Franca Hackathon',
    time: '2 wks',
    text: `I joined my first hackathon and our team took 3rd place out of 12 teams at the FATEC Franca Hackathon! 🏆

Thanks to Nalberth Carvalho and Gustavo Henrique Andrade for helping build the product in just 12 hours.

We built a computer-vision solution for people-flow control at the Alta Café event, with a real-time dashboard for occupancy, peak hours, and flow reports.`,
  },
]

const testimonialsEn: Testimonial[] = [
  {
    ...testimonialsPt[0],
    quote:
      'I had the opportunity to study with Davi at FATEC and closely follow his dedication and Java expertise. He stands out for applying object-oriented concepts, solving problems efficiently, and collaborating with a team.',
  },
  {
    ...testimonialsPt[1],
    quote: 'Excellent work, Davi. Keep it up — the future is promising!',
  },
]

const techCategoriesEn: TechCategory[] = [
  { title: 'Languages', items: techCategoriesPt[0].items },
  { title: 'Backend', items: techCategoriesPt[1].items },
  { title: 'Frontend', items: techCategoriesPt[2].items },
  { title: 'Infrastructure & tools', items: techCategoriesPt[3].items },
]

const dockPt: Translation['dock'] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'stack', label: 'Stack' },
  { id: 'posts', label: 'Posts' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'contato', label: 'Contato' },
]

const dockEn: Translation['dock'] = [
  { id: 'sobre', label: 'About' },
  { id: 'projetos', label: 'Projects' },
  { id: 'experiencia', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'posts', label: 'Posts' },
  { id: 'depoimentos', label: 'Testimonials' },
  { id: 'contato', label: 'Contact' },
]

export const translations: Record<Locale, Translation> = {
  'pt-BR': {
    meta: {
      title: 'Davi Xavier | Portfólio',
      description:
        'Portfólio de Davi Xavier, desenvolvedor de software especializado em aplicações web e mobile.',
    },
    languageLabel: 'Alterar idioma',
    menus: {
      go: 'Ir',
      window: 'Janela',
      closeWindow: 'Fechar janela',
      maximize: 'Ampliar',
      showAll: 'Mostrar todas',
      arrange: 'Arrumar janelas',
      aboutThisMac: 'Sobre este Mac…',
      systemSound: 'Som do sistema',
    },
    windows: {
      sobre: 'Sobre',
      mac: 'Sobre este Mac',
      changelog: 'changelog.md',
      projetos: 'Projetos',
      experiencia: 'Experiência',
      stack: 'Stack',
      posts: 'Posts',
      depoimentos: 'Depoimentos',
      contato: 'Contato',
    },
    dock: dockPt,
    profile: {
      role: profilePt.role,
      work: profilePt.work,
      study: profilePt.study,
      bio: profilePt.bio,
      bioExtra: profilePt.bioExtra,
    },
    about: {
      photoAlt: `Foto de ${profilePt.name}`,
      work: 'Trabalho',
      study: 'Estudo',
      role: 'Papel',
      email: 'E-mail',
      cta: 'Ver o que eu construo',
    },
    services: servicesPt,
    knowledge: {
      heading: 'O que estou estudando',
      areas: knowledgeAreasPt,
    },
    stack: {
      intro: 'Tecnologias que uso no dia a dia.',
      categories: techCategoriesPt,
    },
    projects: {
      items: projectsPt,
      seeAll: 'Ver tudo no GitHub →',
    },
    experience: {
      items: experiencesPt,
      file: 'experiencia.log',
      technologies: 'Tecnologias:',
    },
    posts: {
      intro: 'Alguns posts e conquistas compartilhados no LinkedIn.',
      items: postsPt,
      likes: 'curtidas',
      comments: 'comentários',
      reposts: 'republicações',
      seeLinkedIn: 'Ver no LinkedIn →',
    },
    testimonials: {
      items: testimonialsPt,
      connector: 'na',
    },
    contact: {
      blurb: 'Quer conversar sobre um projeto, vaga ou ideia?',
      downloadCv: 'Baixar currículo (PDF)',
    },
    mac: {
      hint: 'arraste para girar',
      name: 'MacBook Pro',
      version: 'macOS Sequoia 15.2',
      specs: [
        { label: 'Processador', value: 'Chip Apple M4 Pro' },
        { label: 'Memória', value: '24 GB' },
        { label: 'Disco de arranque', value: 'Macintosh HD — 512 GB' },
        { label: 'Gráficos', value: 'Apple M4 Pro (GPU de 20 núcleos)' },
        { label: 'Número de série', value: 'H3W2K9L4Q7XM' },
      ],
      copyright: '© 2026 Davi Xavier',
    },
    calendarName: 'Seu Calendário Acadêmico',
  },
  en: {
    meta: {
      title: 'Davi Xavier | Portfolio',
      description:
        'Portfolio of Davi Xavier, a software developer specializing in web and mobile applications.',
    },
    languageLabel: 'Change language',
    menus: {
      go: 'Go',
      window: 'Window',
      closeWindow: 'Close window',
      maximize: 'Zoom',
      showAll: 'Show all',
      arrange: 'Arrange windows',
      aboutThisMac: 'About This Mac…',
      systemSound: 'System sound',
    },
    windows: {
      sobre: 'About',
      mac: 'About This Mac',
      changelog: 'changelog.md',
      projetos: 'Projects',
      experiencia: 'Experience',
      stack: 'Stack',
      posts: 'Posts',
      depoimentos: 'Testimonials',
      contato: 'Contact',
    },
    dock: dockEn,
    profile: {
      role: 'Full Stack Developer',
      work: 'Grid360, Full Stack',
      study: 'ADS, FATEC Franca',
      bio: 'I am a Software Developer with around two years of experience. I mainly work with Node.js, TypeScript, and React Native, and I also use Python and AWS day to day.',
      bioExtra:
        'I study Systems Analysis and Development at FATEC Franca (expected graduation Dec/2027) and build full stack products with Java, Spring Boot, React, and NestJS.',
    },
    about: {
      photoAlt: `Photo of ${profilePt.name}`,
      work: 'Work',
      study: 'Study',
      role: 'Role',
      email: 'Email',
      cta: 'See what I build',
    },
    services: ['Web Developer', 'Backend Developer', 'Mobile Developer'],
    knowledge: {
      heading: 'What I am studying',
      areas: [
        {
          title: 'Architecture',
          items: 'Monoliths, layers, hexagonal, microservices',
        },
        {
          title: 'Distributed systems',
          items: 'APIs, queues, cache',
        },
      ],
    },
    stack: {
      intro: 'Technologies I use day to day.',
      categories: techCategoriesEn,
    },
    projects: {
      items: projectsEn,
      seeAll: 'See everything on GitHub →',
    },
    experience: {
      items: experiencesEn,
      file: 'experience.log',
      technologies: 'Technologies:',
    },
    posts: {
      intro: 'Some posts and achievements shared on LinkedIn.',
      items: postsEn,
      likes: 'likes',
      comments: 'comments',
      reposts: 'reposts',
      seeLinkedIn: 'See on LinkedIn →',
    },
    testimonials: {
      items: testimonialsEn,
      connector: 'at',
    },
    contact: {
      blurb: 'Want to talk about a project, role, or idea?',
      downloadCv: 'Download resume (PDF)',
    },
    mac: {
      hint: 'drag to rotate',
      name: 'MacBook Pro',
      version: 'macOS Sequoia 15.2',
      specs: [
        { label: 'Processor', value: 'Apple M4 Pro chip' },
        { label: 'Memory', value: '24 GB' },
        { label: 'Startup Disk', value: 'Macintosh HD — 512 GB' },
        { label: 'Graphics', value: 'Apple M4 Pro (20-core GPU)' },
        { label: 'Serial Number', value: 'H3W2K9L4Q7XM' },
      ],
      copyright: '© 2026 Davi Xavier',
    },
    calendarName: 'Your Academic Calendar',
  },
}
