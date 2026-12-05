export type Project = {
  name: string
  description: string
  tags: string[]
  icon?: string
  preview?: string
  badge?: string
  liveUrl?: string
  githubUrl?: string
  frontendUrl?: string
  backendUrl?: string
}

export type Experience = {
  title: string
  company: string
  date: string
  points: string[]
  technologies: string[]
}

export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  image: string
}

export const profile = {
  name: 'Davi Xavier',
  handle: '@daviixs',
  role: 'Desenvolvedor Full Stack',
  work: 'Grid360, Full Stack',
  study: 'ADS, FATEC Franca',
  avatar: 'https://avatars.githubusercontent.com/u/196254008?v=4',
  bio: 'Sou Desenvolvedor de Software com cerca de dois anos de experiência. Trabalho principalmente com Node.js, TypeScript e React Native, e também uso Python e AWS no dia a dia.',
  bioExtra:
    'Curso Análise e Desenvolvimento de Sistemas na FATEC Franca (conclusão prevista para dez/2027) e construo produtos full stack com Java, Spring Boot, React e NestJS.',
  github: 'https://github.com/daviixs',
  linkedin: 'https://www.linkedin.com/in/davi-xavier-silva/',
  website: 'https://davixs.com.br',
  email: 'xaviersilvadavi@gmail.com',
  cvUrl: '/cv/curriculo-davi-xavier-fullstack.pdf',
}

export const projects: Project[] = [
  {
    name: 'Grid360',
    description:
      'Plataforma de saúde e fitness com app mobile e web: rotas reais, elevação, Live Activities, HealthKit, planos e assinaturas.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Next.js', 'Python'],
    icon: '/icons/projects/grid360.jpg',
    badge: 'Trabalho aqui',
    liveUrl: 'https://grid360.app',
  },
  {
    name: 'ReCall',
    description:
      'App macOS em SwiftUI que transforma notas do Obsidian em cartões de estudo com resposta escrita, correção por LLM e repetição espaçada (Anki SM-2).',
    tags: ['SwiftUI', 'Hono', 'TypeScript', 'macOS'],
    icon: '/icons/projects/recall.png',
    preview: '/gifs/recall.gif',
    liveUrl: 'https://recall.davixs.com.br',
    githubUrl: 'https://github.com/daviixs/recall',
  },
  {
    name: 'Foucusly',
    description:
      'App local-first de foco com Pomodoro, tarefas, projetos, relatórios e webhooks. React + Fastify + SQLite.',
    tags: ['React', 'Fastify', 'TypeScript', 'SQLite'],
    icon: '/icons/projects/foucusly.png',
    preview: '/gifs/focusly.gif',
    liveUrl: 'https://daviixs.github.io/foucusly/',
    githubUrl: 'https://github.com/daviixs/foucusly',
  },
  {
    name: 'ConnectMouse',
    description:
      'Transforma o celular em mouse e teclado sem fio no Mac/PC pela Wi-Fi local, com app Expo e agente em Rust.',
    tags: ['React Native', 'Rust', 'Expo', 'Swift'],
    icon: '/icons/projects/connectmouse.png',
    preview: '/gifs/connectmouse.gif',
    liveUrl: 'https://connectmouse.davixs.com.br',
    githubUrl: 'https://github.com/daviixs/wifi-mouse',
  },
  {
    name: 'bio4.dev',
    description:
      'Plataforma de bio links com página personalizável, design moderno e gestão simples de links.',
    tags: ['NestJS', 'Supabase', 'PostgreSQL'],
    icon: '/icons/projects/bio4dev.png',
    preview: '/gifs/bio4dev.gif',
    liveUrl: 'https://bio4dev.davixs.com.br/',
    frontendUrl: 'https://github.com/daviixs/front-bio4dev',
    backendUrl: 'https://github.com/daviixs/api-bio4dev',
  },
  {
    name: 'amigooculto.site',
    description:
      'Sorteios de amigo secreto com wishlist, código único, aprovação do organizador e resultado por e-mail.',
    tags: ['NestJS', 'React', 'TypeScript'],
    icon: '/icons/projects/amigooculto.png',
    preview: '/gifs/amigooculto.gif',
    liveUrl: 'https://amigooculto.site/',
    frontendUrl: 'https://github.com/daviixs/front-amigoocult0',
    backendUrl: 'https://github.com/daviixs/api-amigooculto',
  },
  {
    name: 'Seu Calendário Acadêmico',
    description:
      'Gestão acadêmica com prazos, editais e cronogramas unificados, mais lembretes por e-mail.',
    tags: ['Spring Boot', 'React', 'Redis', 'Docker'],
    icon: '/icons/projects/calendario.png',
    preview: '/gifs/calendario.gif',
    liveUrl: 'https://fatec-listadeatividades.vercel.app',
    githubUrl: 'https://github.com/daviixs/fatec-listadeatividades',
  },
  {
    name: 'Chat It',
    description:
      'Agendamento por chat inteligente: o usuário escolhe o serviço, informa dados e confirma o horário.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Zustand'],
    icon: '/icons/projects/chatit.png',
    liveUrl: 'https://chat-agendamentos-rmqy.vercel.app/',
    githubUrl: 'https://github.com/daviixs/chat-agendamentos',
  },
  {
    name: 'GuardaZap',
    description:
      'Importa conversas do WhatsApp via PDF, estrutura mensagens e permite busca por termo, autor ou data.',
    tags: ['React', 'Python', 'SQLite'],
    icon: '/icons/projects/guardazap-icon.png',
    githubUrl: 'https://github.com/daviixs/guardazap',
  },
]

export const experiences: Experience[] = [
  {
    title: 'Desenvolvedor Full Stack',
    company: 'Grid360',
    date: 'Mai. 2026 – Atual',
    points: [
      'Evolução de uma plataforma de saúde e fitness com mais de 1.000 usuários, incluindo refatoração de aproximadamente 90% da arquitetura e das interfaces com React Native, TypeScript e Expo, priorizando modularidade, reutilização de componentes e facilidade de manutenção.',
      'Desenvolvimento de funcionalidades mobile de mapas, incluindo planejamento de rotas sobre ruas reais, perfis de elevação, percursos salvos e rastreamento de atividades em tempo real.',
      'Implementação de integrações nativas para iOS e Android, incluindo Live Activities e HealthKit, para exibição do progresso dos treinos e sincronização de dados de saúde aumentando a conversão em 10%.',
      'Desenvolvimento de funcionalidades da plataforma web com Next.js e TypeScript, incluindo landing page, planos, assinaturas e navegação, além da implementação de APIs com Python e FastAPI.',
      'Utilização de Codex, Claude Code e Cursor para acelerar implementação e refatoração, com entregas de funcionalidades até 3x mais rápidas e redução dos ciclos de desenvolvimento de 1–2 semanas para 2–3 dias. Implementação de pipelines de CI/CD com GitHub Actions e deploy via Cloudflare, automatizando builds, validações e entregas.',
    ],
    technologies: [
      'React Native',
      'TypeScript',
      'Expo',
      'Next.js',
      'Python',
      'FastAPI',
      'AWS',
      'Codex',
      'Claude Code',
      'Cursor',
      'GitHub Actions',
      'Cloudflare',
    ],
  },
  {
    title: 'Estagiário de Desenvolvimento Full Stack',
    company: 'Zeine / NOAH Entregas',
    date: 'Ago. 2025 – Out. 2025',
    points: [
      'Desenvolvimento de APIs REST com NestJS para cálculo de taxas de entrega, otimização de rotas e integrações com serviços externos, contribuindo para uma redução de aproximadamente 40% no tempo de resposta.',
      'Otimização do PostgreSQL por meio de indexação, revisão de joins e reestruturação de consultas, alcançando melhorias de desempenho de até 50%.',
      'Desenvolvimento de dashboards operacionais com React e Tailwind CSS, integrando Google Maps ao planejamento de entregas. O aplicativo NOAH Entregas apresentou redução de até 30% no tempo médio de entrega em testes internos.',
      'Desenvolvimento de APIs REST com NestJS e TypeScript para cadastro e gerenciamento de entregadores, utilizando PostgreSQL e Prisma ORM, suportando o gerenciamento de 100+ entregadores.',
      'Implementação de notificações de solicitações de entrega em tempo real utilizando WebSockets e Socket.IO, reduzindo o tempo de comunicação entre a plataforma e os entregadores em 10%.',
      'Integração dos fluxos de disponibilidade dos entregadores, solicitações e atualização de pedidos, contribuindo para uma redução de 15% no tempo de processamento das solicitações.',
    ],
    technologies: [
      'NestJS',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Prisma ORM',
      'React',
      'Tailwind CSS',
      'Google Maps',
      'Socket.IO',
      'WebSockets',
      'REST APIs',
      'JWT',
      'Docker',
    ],
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Tive a oportunidade de estudar com o Davi na FATEC e pude acompanhar de perto sua dedicação e expertise em Java. Ele se destaca pela capacidade de aplicar conceitos de orientação a objetos, resolver problemas de forma eficiente e colaborar em equipe.',
    name: 'Nalberth Carvalho',
    role: 'Network Monitoring (NOC)',
    company: 'DESKTOP',
    image: '/testimonials/nalberth.jpg',
  },
  {
    quote: 'Excelente Davi, continue nessa pegada que o futuro é promissor!',
    name: 'Cristiano Quituxe',
    role: 'Squad Leader',
    company: 'ZEINE',
    image: '/testimonials/cristiano.jpg',
  },
]

export const services = [
  'Desenvolvedor Web',
  'Desenvolvedor Backend',
  'Desenvolvedor Mobile',
]

export type Technology = {
  name: string
  icon: string
}

export type TechCategory = {
  title: string
  items: Technology[]
}

export const techCategories: TechCategory[] = [
  {
    title: 'Linguagens',
    items: [
      { name: 'TypeScript', icon: '/icons/tech/typescript.png' },
      { name: 'JavaScript', icon: '/icons/tech/javascript.png' },
      { name: 'Python', icon: '/icons/tech/python.svg' },
      { name: 'Java', icon: '/icons/tech/java.png' },
      { name: 'SQL', icon: '/icons/tech/sql.svg' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: '/icons/tech/nodejs.png' },
      { name: 'NestJS', icon: '/icons/tech/nestjs.png' },
      { name: 'FastAPI', icon: '/icons/tech/fastapi.svg' },
      { name: 'Prisma ORM', icon: '/icons/tech/prisma.png' },
      { name: 'PostgreSQL', icon: '/icons/tech/postgresql.png' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: '/icons/tech/reactjs.png' },
      { name: 'Next.js', icon: '/icons/tech/nextjs.svg' },
      { name: 'Vite', icon: '/icons/tech/vite.svg' },
      { name: 'Tailwind CSS', icon: '/icons/tech/tailwind.png' },
      { name: 'Expo', icon: '/icons/tech/expo.svg' },
    ],
  },
  {
    title: 'Infraestrutura e ferramentas',
    items: [
      { name: 'AWS', icon: '/icons/tech/aws.svg' },
      { name: 'Docker', icon: '/icons/tech/docker.png' },
      { name: 'Git', icon: '/icons/tech/git.png' },
      { name: 'GitHub Actions', icon: '/icons/tech/githubactions.svg' },
      { name: 'Cloudflare', icon: '/icons/tech/cloudflare.svg' },
      { name: 'Codex', icon: '/icons/tech/codex.svg' },
      { name: 'Claude Code', icon: '/icons/tech/claude.png' },
      { name: 'Cursor', icon: '/icons/tech/cursor.svg' },
    ],
  },
]

export const technologies: Technology[] = techCategories.flatMap((category) => category.items)

export const knowledgeAreas = [
  {
    title: 'Arquitetura',
    items: 'Monólitos, camadas, hexagonal, microsserviços',
  },
  {
    title: 'Sistemas distribuídos',
    items: 'APIs, filas, cache',
  },
]

export type Post = {
  title: string
  time: string
  text: string
  images: string[]
  likes: number
  comments: number
  reposts: number
}

export const posts: Post[] = [
  {
    title: 'Campeão do Hackathon Resend + Replit',
    time: '1 sem',
    text: `Campeão do Hackathon Resend + Replit! 🏆

Neste último final de semana, tive a incrível experiência de ir a São Paulo e conquistar o 1º lugar no Hackathon da Resend e Replit junto com a minha equipe: Sthefano Bortolatto, Igor Stefano, Lucas Mesquita.

A ideia era simples: chegar com um problema ou uma ideia e sair com um aplicativo funcional publicado. Nós desenvolvemos o Pettsy, um app mobile que facilita a vida dos PetSitters em São Paulo.

Orgulho imenso do que construímos em tão pouco tempo! Que venham os próximos desafios.`,
    images: [
      '/posts/hackathon-resend-1.jpeg',
      '/posts/hackathon-resend-2.jpeg',
      '/posts/hackathon-resend-3.jpeg',
    ],
    likes: 127,
    comments: 23,
    reposts: 8,
  },
  {
    title: '3º lugar no HACKATHON - Fatec Franca',
    time: '2 sem',
    text: `Participei do meu primeiro HACKATHON e nossa equipe conquistou o 3º lugar entre 12 equipes no HACKATHON - Fatec Franca! 🏆

Agradeço aos meus amigos Nalberth Carvalho e Gustavo Henrique Andrade por terem me ajudado a construir esse produto em apenas 12 horas.

Desenvolvemos uma solução de visão computacional para controle de fluxo de pessoas no evento da Alta Café, com dashboard em tempo real para lotação, horários de pico e relatórios de fluxo.`,
    images: [
      '/posts/hackathon-fatec-1.jpeg',
      '/posts/hackathon-fatec-2.jpeg',
      '/posts/hackathon-fatec-3.jpeg',
    ],
    likes: 89,
    comments: 15,
    reposts: 5,
  },
]

export type WindowId =
  | 'sobre'
  | 'mac'
  | 'changelog'
  | 'projetos'
  | 'experiencia'
  | 'stack'
  | 'posts'
  | 'depoimentos'
  | 'contato'

export const dockItems: { id: WindowId; label: string; icon: string }[] = [
  { id: 'sobre', label: 'Sobre', icon: 'imac' },
  { id: 'projetos', label: 'Projetos', icon: 'pasta' },
  { id: 'experiencia', label: 'Experiência', icon: 'terminal' },
  { id: 'stack', label: 'Stack', icon: 'applications-folder' },
  { id: 'posts', label: 'Posts', icon: 'ibook' },
  { id: 'depoimentos', label: 'Depoimentos', icon: 'ichat' },
  { id: 'contato', label: 'Contato', icon: 'mail' },
]
