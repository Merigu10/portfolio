// Todo el texto de la web. Cada texto va en español y en inglés.

export const EMAIL = 'meritxellguzman1@gmail.com'
export const GITHUB = 'https://github.com/Merigu10'
export const LINKEDIN = 'https://linkedin.com/in/meritxellgv'

export const ui = {
  es: {
    skip: 'Saltar al contenido', nav: { projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    switchLang: 'English', heroTitle: 'Cosas que he programado',
    heroText: 'Soy Meri, software engineer en Roche. Estos son mis proyectos personales.',
    seeProjects: 'Ver proyectos', write: 'Escribirme',
    openCase: 'Ver el proyecto', otherTitle: 'Otros proyectos', code: 'Ver el código',
    privateCode: 'El código es privado.',
    how: 'Detalles técnicos', stack: 'Hecho con', next: 'Siguiente proyecto', all: 'Todos los proyectos',
    enlarge: 'Abrir la captura a tamaño completo', sample: 'Las capturas usan datos inventados.',
    aboutTitle: 'Sobre mí',
    career: 'Trayectoria', tools: 'Con qué trabajo',
    contactTitle: 'Contacto',
    copy: 'Copiar dirección', copied: 'Dirección copiada', notFound: 'Esta página no existe', notFoundText: 'Puede que el enlace sea antiguo. Los proyectos están en la portada.',
  },
  en: {
    skip: 'Skip to content', nav: { projects: 'Projects', about: 'About', contact: 'Contact' },
    switchLang: 'Español', heroTitle: 'Things I’ve built',
    heroText: 'I’m Meri, a software engineer at Roche. These are my personal projects.',
    seeProjects: 'See projects', write: 'Email me',
    openCase: 'See the project', otherTitle: 'Other projects', code: 'See the code',
    privateCode: 'The code is private.',
    how: 'Technical details', stack: 'Built with', next: 'Next project', all: 'All projects',
    enlarge: 'Open the full-size screenshot', sample: 'Screenshots use invented data. The apps are in Spanish.',
    aboutTitle: 'About me',
    career: 'Background', tools: 'What I work with',
    contactTitle: 'Contact',
    copy: 'Copy address', copied: 'Address copied', notFound: 'This page doesn’t exist', notFoundText: 'The link may be out of date. The projects are on the home page.',
  },
}

export const projects = [
  {
    id: 'modo-comando', name: 'Modo Comando', theme: 'felt', cover: 'comando-mesa', phone: 'comando-movil',
    summary: {
      es: 'Mesa online para jugar a Commander, de 2 a 4 jugadores. Se entra con un enlace y cada uno importa su mazo. Tiene chat de voz, versión móvil y bots.',
      en: 'Online table for playing Commander, 2 to 4 players. Join with a link and import your deck. It has voice chat, a mobile version and bots.',
    },
    coverAlt: { es: 'Mesa de Modo Comando con cuatro jugadores, sus cartas y el registro de la partida', en: 'Modo Comando table with four players, their cards and the game log' },
    phoneAlt: { es: 'La misma mesa en un teléfono', en: 'The same table on a phone' },
    shots: [
      { img: 'comando-combate', es: 'Combate: ataques, bloqueos y resultado previsto.', en: 'Combat: attacks, blocks and expected result.' },
      { img: 'comando-mazo', es: 'Editor de mazos, con curva de maná y validación de Commander.', en: 'Deck editor, with mana curve and Commander validation.' },
    ],
    how: {
      es: ['No hay motor de reglas: las aplican los jugadores.', 'La mano y la biblioteca de cada jugador no se envían a los demás.', 'Cada sala es un Durable Object de Cloudflare, que guarda la partida y las conexiones WebSocket.', 'Las cartas vienen de la API de Scryfall.'],
      en: ['There is no rules engine: players apply the rules.', 'Each player’s hand and library are never sent to the others.', 'Each room is a Cloudflare Durable Object, which holds the game and the WebSocket connections.', 'Card data comes from the Scryfall API.'],
    },
    stack: 'TypeScript, React, WebSockets, WebRTC, Cloudflare Workers, Vitest, Playwright',
    note: { es: 'Modo Comando es un proyecto de fans, no oficial y sin relación con Wizards of the Coast. Las cartas de las capturas son inventadas.', en: 'Modo Comando is an unofficial fan project with no connection to Wizards of the Coast. The cards in the screenshots are invented.' },
  },
  {
    id: 'nuestra-boda', name: 'Nuestra Boda', theme: 'wine', cover: 'boda-mesas', phone: 'boda-movil',
    summary: {
      es: 'App para organizar una boda: presupuesto, sitios, invitados, plano de mesas y tareas. Se sincroniza en tiempo real entre dispositivos.',
      en: 'App for planning a wedding: budget, venues, guests, seating plan and tasks. It syncs between devices in real time.',
    },
    coverAlt: { es: 'Plano de mesas de Nuestra Boda con seis mesas redondas y los invitados sentados', en: 'Nuestra Boda seating plan with six round tables and seated guests' },
    phoneAlt: { es: 'Resumen de la boda en un teléfono', en: 'Wedding overview on a phone' },
    shots: [
      { img: 'boda-resumen', es: 'Resumen del presupuesto y máximo por invitado.', en: 'Budget overview and maximum per guest.' },
      { img: 'boda-gastos', es: 'Gastos: estimado, real, pagado y fecha límite.', en: 'Expenses: estimated, actual, paid and due date.' },
    ],
    how: {
      es: ['Servidor en Node.js sin dependencias.', 'Una cuenta por boda, con los datos separados.', 'Contraseñas con scrypt, límite de intentos y comprobación de origen.', 'Reparto automático de mesas según el grupo y las notas de cada invitado.'],
      en: ['Node.js server with no dependencies.', 'One account per wedding, with separate data.', 'Passwords hashed with scrypt, rate limiting and origin checks.', 'Automatic seating based on each guest’s group and notes.'],
    },
    stack: 'Node.js, JavaScript, HTML, CSS, Docker, GitHub Actions',
  },
]

export const others = [
  { name: 'EPUB Drop', url: 'https://github.com/Merigu10/epubdrop', es: 'Plugin de KOReader para pasar EPUB entre el iPhone y el lector por wifi, con un código QR. Lua.', en: 'KOReader plugin for moving EPUBs between an iPhone and the e-reader over Wi-Fi, using a QR code. Lua.' },
  { name: { es: 'Progresión del Alzheimer con grafos', en: 'Alzheimer’s progression with graphs' }, url: 'https://github.com/Merigu10/tfm-gnn-public', es: 'Trabajo de fin de máster. Graph Neural Networks con datos de ADNI: biomarcadores, neuroimagen y datos demográficos. Python y PyTorch Geometric.', en: 'Master’s thesis. Graph Neural Networks on ADNI data: biomarkers, brain imaging and demographics. Python and PyTorch Geometric.' },
  { name: 'micro-anim-kit', url: 'https://github.com/Merigu10/micro-anim-kit', es: 'Librería de microanimaciones para dashboards, sin dependencias. React y TypeScript.', en: 'Micro-animation library for dashboards, no dependencies. React and TypeScript.' },
]

export const career = [
  { when: { es: 'Desde 2023', en: 'Since 2023' }, what: 'Software Engineer', where: 'Roche', es: 'Desarrollo backend, procesamiento de datos y pruebas automáticas.', en: 'Backend development, data processing and automated testing.' },
  { when: { es: '2024 a 2025', en: '2024 to 2025' }, what: { es: 'Máster en Inteligencia Artificial', en: 'Master’s in Artificial Intelligence' }, where: 'Universidad Internacional de Valencia', es: 'Trabajo de fin de máster sobre la progresión del Alzheimer, con un 9.', en: 'Thesis on the progression of Alzheimer’s, graded 9 out of 10.' },
  { when: { es: '2017 a 2021', en: '2017 to 2021' }, what: { es: 'Ingeniería Informática', en: 'Computer Engineering' }, where: 'Universitat Autònoma de Barcelona', es: 'Con un Erasmus en Noruega.', en: 'Including an Erasmus stay in Norway.' },
]

export const tools = [
  ['Backend', 'Java, Spring Boot, ObjectScript, Node.js, SQL'],
  ['Web', 'TypeScript, React, HTML, CSS'],
  [{ es: 'Datos e IA', en: 'Data and AI' }, 'Python, Pandas, scikit-learn, PyTorch Geometric'],
  [{ es: 'Pruebas y despliegue', en: 'Testing and deployment' }, 'Jest, Cypress, Playwright, Docker, GitHub Actions, Cloudflare'],
]
