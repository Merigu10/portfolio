// Todo el texto de la web. Cada texto va en español y en inglés.

export const EMAIL = 'meritxellguzman1@gmail.com'
export const GITHUB = 'https://github.com/Merigu10'
export const LINKEDIN = 'https://linkedin.com/in/meritxellgv'

export const ui = {
  es: {
    skip: 'Saltar al contenido', nav: { projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    switchLang: 'English', heroTitle: 'Ingeniera de software backend',
    heroText: 'Desarrollo backend y pruebas automatizadas en Roche. Máster en Inteligencia Artificial. Trabajo con agentes y skills de Claude Code, y en mis proyectos propios me encargo de todo, de la arquitectura al despliegue.',
    seeProjects: 'Ver proyectos', write: 'Contactar',
    openCase: 'Ver proyecto', otherTitle: 'Otros proyectos', code: 'Ver el código',
    privateCode: 'Repositorio privado.',
    how: 'Arquitectura', stack: 'Tecnologías', next: 'Siguiente proyecto', all: 'Todos los proyectos',
    enlarge: 'Abrir la captura a tamaño completo', sample: 'Las capturas usan datos inventados.',
    aboutTitle: 'Sobre mí',
    career: 'Experiencia y formación', tools: 'Especialidades', pause: 'Pausar el giro', play: 'Reanudar el giro',
    contactTitle: 'Contacto',
    copy: 'Copiar dirección', copied: 'Dirección copiada', notFound: 'Esta página no existe', notFoundText: 'Puede que el enlace sea antiguo. Los proyectos están en la portada.',
  },
  en: {
    skip: 'Skip to content', nav: { projects: 'Projects', about: 'About', contact: 'Contact' },
    switchLang: 'Español', heroTitle: 'Backend software engineer',
    heroText: 'Backend development and automated testing at Roche. Master’s in Artificial Intelligence. I work with Claude Code agents and skills, and handle my own projects end to end, from architecture to deployment.',
    seeProjects: 'View projects', write: 'Get in touch',
    openCase: 'View project', otherTitle: 'Other projects', code: 'See the code',
    privateCode: 'Private repository.',
    how: 'Architecture', stack: 'Technologies', next: 'Next project', all: 'All projects',
    enlarge: 'Open the full-size screenshot', sample: 'Screenshots use invented data. The apps are in Spanish.',
    aboutTitle: 'About me',
    career: 'Experience and education', tools: 'Specialities', pause: 'Pause rotation', play: 'Resume rotation',
    contactTitle: 'Contact',
    copy: 'Copy address', copied: 'Address copied', notFound: 'This page doesn’t exist', notFoundText: 'The link may be out of date. The projects are on the home page.',
  },
}

export const projects = [
  {
    id: 'modo-comando', name: 'Modo Comando', theme: 'felt', cover: 'comando-mesa', phone: 'comando-movil',
    summary: {
      es: 'Aplicación web multijugador en tiempo real para partidas de Commander (Magic: The Gathering) de 2 a 4 jugadores. Incluye salas por enlace, importación de mazos, chat de voz, versión móvil y bots.',
      en: 'Real-time multiplayer web app for Commander (Magic: The Gathering) games with 2 to 4 players. Includes rooms shared by link, deck import, voice chat, a mobile version and bots.',
    },
    coverAlt: { es: 'Mesa de Modo Comando con cuatro jugadores, sus cartas y el registro de la partida', en: 'Modo Comando table with four players, their cards and the game log' },
    phoneAlt: { es: 'La misma mesa en un teléfono', en: 'The same table on a phone' },
    shots: [
      { img: 'comando-combate', es: 'Fase de combate, con ataques, bloqueos y resultado previsto.', en: 'Combat phase, with attacks, blocks and expected result.' },
      { img: 'comando-mazo', es: 'Editor de mazos, con curva de maná y validación de las reglas del formato.', en: 'Deck editor, with mana curve and validation of the format’s rules.' },
    ],
    how: {
      es: ['Cada sala se ejecuta en un Durable Object de Cloudflare, que gestiona el estado de la partida y las conexiones WebSocket.', 'La información oculta se filtra en el servidor: la mano y la biblioteca de un jugador no se envían a los demás.', 'Los datos de las cartas se obtienen de la API de Scryfall.', 'Pruebas unitarias, de integración y end-to-end.'],
      en: ['Each room runs in a Cloudflare Durable Object, which manages game state and WebSocket connections.', 'Hidden information is filtered on the server: a player’s hand and library are never sent to the others.', 'Card data is retrieved from the Scryfall API.', 'Unit, integration and end-to-end tests.'],
    },
    stack: 'TypeScript, React, WebSockets, WebRTC, Cloudflare Workers, Vitest, Playwright',
    note: { es: 'Modo Comando es un proyecto de fans, no oficial y sin relación con Wizards of the Coast. Las cartas de las capturas son inventadas.', en: 'Modo Comando is an unofficial fan project with no connection to Wizards of the Coast. The cards in the screenshots are invented.' },
  },
  {
    id: 'nuestra-boda', name: 'Nuestra Boda', theme: 'wine', cover: 'boda-mesas', phone: 'boda-movil',
    summary: {
      es: 'Aplicación web para planificar bodas: presupuesto, comparativa de espacios, invitados, plano de mesas y tareas. Cada boda tiene su cuenta y los datos se sincronizan en tiempo real.',
      en: 'Web app for planning weddings: budget, venue comparison, guests, seating plan and tasks. Each wedding has its own account and data syncs in real time.',
    },
    coverAlt: { es: 'Plano de mesas de Nuestra Boda con seis mesas redondas y los invitados sentados', en: 'Nuestra Boda seating plan with six round tables and seated guests' },
    phoneAlt: { es: 'Resumen de la boda en un teléfono', en: 'Wedding overview on a phone' },
    shots: [
      { img: 'boda-resumen', es: 'Resumen del presupuesto, con el gasto máximo por invitado.', en: 'Budget overview, with maximum spend per guest.' },
      { img: 'boda-gastos', es: 'Control de gastos: importe estimado, real y pagado, y fecha límite.', en: 'Expense tracking: estimated, actual and paid amounts, and due date.' },
    ],
    how: {
      es: ['Servidor en Node.js sin dependencias externas.', 'Datos aislados por cuenta.', 'Contraseñas protegidas con scrypt, límite de intentos y comprobación de origen.', 'Asignación automática de mesas según el grupo y las notas de cada invitado.'],
      en: ['Node.js server with no external dependencies.', 'Data isolated per account.', 'Passwords hashed with scrypt, rate limiting and origin checks.', 'Automatic seating based on each guest’s group and notes.'],
    },
    stack: 'Node.js, JavaScript, HTML, CSS, Docker, GitHub Actions',
  },
]

export const others = [
  { name: { es: 'Coach de Valorant', en: 'Valorant coach' }, es: 'Skill de Claude Code que analiza partidas: graba la pantalla, separa las rondas, detecta las muertes y genera un informe de cada ronda. Python y FFmpeg. Repositorio privado.', en: 'Claude Code skill that analyses matches: it records the screen, splits the rounds, detects deaths and writes a report on each round. Python and FFmpeg. Private repository.' },
  { name: 'EPUB Drop', url: 'https://github.com/Merigu10/epubdrop', es: 'Plugin de KOReader para transferir libros EPUB entre un iPhone y el lector por wifi, mediante código QR. Lua.', en: 'KOReader plugin for transferring EPUB books between an iPhone and the e-reader over Wi-Fi, using a QR code. Lua.' },
  { name: { es: 'Progresión del Alzheimer con grafos', en: 'Alzheimer’s progression with graphs' }, url: 'https://github.com/Merigu10/tfm-gnn-public', es: 'Trabajo de fin de máster. Graph Neural Networks con datos de ADNI: biomarcadores, neuroimagen y datos demográficos. Python y PyTorch Geometric.', en: 'Master’s thesis. Graph Neural Networks on ADNI data: biomarkers, brain imaging and demographics. Python and PyTorch Geometric.' },
  { name: 'micro-anim-kit', url: 'https://github.com/Merigu10/micro-anim-kit', es: 'Librería de microanimaciones para dashboards, sin dependencias. React y TypeScript.', en: 'Micro-animation library for dashboards, no dependencies. React and TypeScript.' },
]

export const career = [
  { when: { es: 'Desde 2022', en: 'Since 2022' }, what: 'Software Engineer', where: 'Roche', es: 'Desarrollo backend, procesamiento de datos y pruebas automáticas.', en: 'Backend development, data processing and automated testing.' },
  { when: { es: '2024 a 2025', en: '2024 to 2025' }, what: { es: 'Máster en Inteligencia Artificial', en: 'Master’s in Artificial Intelligence' }, where: 'Universidad Internacional de Valencia', es: 'Trabajo de fin de máster sobre la progresión del Alzheimer, con un 9.', en: 'Thesis on the progression of Alzheimer’s, graded 9 out of 10.' },
  { when: { es: '2017 a 2021', en: '2017 to 2021' }, what: { es: 'Ingeniería Informática', en: 'Computer Engineering' }, where: 'Universitat Autònoma de Barcelona', es: 'Con un Erasmus en Noruega.', en: 'Including an Erasmus stay in Norway.' },
]

export const tools = [
  [{ es: 'Agentes y skills de IA', en: 'AI agents and skills' }, { es: 'Diseño de agentes y skills propios en Claude Code para desarrollo, pruebas, revisión y automatización de tareas.', en: 'Custom Claude Code agents and skills for development, testing, review and task automation.' }],
  ['Backend', { es: 'Servicios, APIs y datos. Java, ObjectScript, Node.js y SQL.', en: 'Services, APIs and data. Java, ObjectScript, Node.js and SQL.' }],
  [{ es: 'Pruebas automatizadas', en: 'Automated testing' }, { es: 'Unitarias, de integración y end-to-end. Jest, Cypress y Playwright.', en: 'Unit, integration and end-to-end. Jest, Cypress and Playwright.' }],
  [{ es: 'Machine learning', en: 'Machine learning' }, { es: 'Graph Neural Networks y análisis de datos. Python y PyTorch Geometric.', en: 'Graph Neural Networks and data analysis. Python and PyTorch Geometric.' }],
]
