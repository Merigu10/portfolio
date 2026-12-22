// Todo el texto de la web. Cada texto va en español y en inglés.

export const EMAIL = 'meritxellguzman1@gmail.com'
export const GITHUB = 'https://github.com/Merigu10'
export const LINKEDIN = 'https://linkedin.com/in/meritxellgv'

export const ui = {
  es: {
    skip: 'Saltar al contenido', nav: { projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    switchLang: 'English', heroTitle: 'Hago herramientas para gente concreta.',
    heroText: 'Soy Meritxell Guzmán, ingeniera de software. Entre semana trabajo en backend; en mi tiempo libre construyo lo que alguien cercano necesita, desde una mesa de cartas a distancia hasta el plano de un banquete.',
    seeProjects: 'Ver proyectos', write: 'Escribirme',
    forWho: 'Para', openCase: 'Ver el proyecto', otherTitle: 'También he hecho', code: 'Ver el código',
    privateCode: 'El código es privado. Si te interesa, escríbeme y te lo enseño.',
    how: 'Cómo funciona por dentro', stack: 'Hecho con', next: 'Siguiente proyecto', all: 'Todos los proyectos',
    enlarge: 'Abrir la captura a tamaño completo', sample: 'Las capturas usan datos inventados.',
    aboutTitle: 'Sobre mí',
    about: [
      'Soy ingeniera informática por la Universitat Autònoma de Barcelona y tengo un máster en Inteligencia Artificial. Trabajo como Software Engineer en Roche, sobre todo en backend y en pruebas automáticas.',
      'Lo que más me gusta es ver a alguien usar algo que he hecho. Por eso mis proyectos suelen empezar con una persona y un problema pequeño, y crecen cuando esa persona vuelve pidiendo algo más.',
    ],
    career: 'Trayectoria', tools: 'Con qué trabajo',
    contactTitle: 'Escríbeme',
    contactText: 'Cuéntame qué te ha interesado o qué tienes entre manos. Te leo en el correo.',
    copy: 'Copiar dirección', copied: 'Dirección copiada', notFound: 'Esta página no existe', notFoundText: 'Puede que el enlace sea antiguo. Los proyectos están en la portada.',
  },
  en: {
    skip: 'Skip to content', nav: { projects: 'Projects', about: 'About', contact: 'Contact' },
    switchLang: 'Español', heroTitle: 'I build tools for particular people.',
    heroText: 'I’m Meritxell Guzmán, a software engineer. During the week I work on backend systems. In my own time I build what someone close to me needs, from a long-distance card table to a wedding seating plan.',
    seeProjects: 'See projects', write: 'Email me',
    forWho: 'For', openCase: 'See the project', otherTitle: 'I also made', code: 'See the code',
    privateCode: 'The code is private. If you’re interested, email me and I’ll show you.',
    how: 'How it works inside', stack: 'Built with', next: 'Next project', all: 'All projects',
    enlarge: 'Open the full-size screenshot', sample: 'Screenshots use invented data. The apps are in Spanish.',
    aboutTitle: 'About me',
    about: [
      'I have a degree in Computer Engineering from the Universitat Autònoma de Barcelona and a master’s in Artificial Intelligence. I work as a Software Engineer at Roche, mostly on backend and automated testing.',
      'What I enjoy most is watching someone use a thing I made. That’s why my projects tend to start with one person and a small problem, and grow when that person comes back asking for more.',
    ],
    career: 'Background', tools: 'What I work with',
    contactTitle: 'Email me',
    contactText: 'Tell me what caught your eye or what you’re working on. I read everything that arrives by email.',
    copy: 'Copy address', copied: 'Address copied', notFound: 'This page doesn’t exist', notFoundText: 'The link may be out of date. The projects are on the home page.',
  },
}

export const projects = [
  {
    id: 'modo-comando', name: 'Modo Comando', theme: 'felt', cover: 'comando-mesa', phone: 'comando-movil',
    forWho: { es: 'amigos que juegan a Commander y viven lejos', en: 'friends who play Commander and live far apart' },
    summary: {
      es: 'Una mesa de Magic en el navegador. Pasas un enlace, cada uno carga su mazo y jugáis de dos a cuatro personas, con voz integrada y bots para los asientos vacíos.',
      en: 'A Magic table in the browser. You share a link, everyone loads a deck, and two to four people play, with built-in voice chat and bots for the empty seats.',
    },
    coverAlt: { es: 'Mesa de Modo Comando con cuatro jugadores, sus cartas y el registro de la partida', en: 'Modo Comando table with four players, their cards and the game log' },
    phoneAlt: { es: 'La misma mesa en un teléfono', en: 'The same table on a phone' },
    shots: [
      { img: 'comando-combate', es: 'En combate, las flechas muestran quién ataca a quién y quién bloquea. La mesa avisa de lo que pasará si nadie cambia nada.', en: 'In combat, arrows show who attacks whom and who blocks. The table says what will happen if nobody changes anything.' },
      { img: 'comando-mazo', es: 'El editor de mazos enseña la curva de maná y comprueba las reglas del formato mientras eliges cartas.', en: 'The deck editor shows the mana curve and checks the format’s rules as you pick cards.' },
    ],
    how: {
      es: ['No es un motor de reglas: como en una mesa física, las reglas las aplican las personas. El programa guarda lo que en persona guarda la mesa.', 'Las cartas ocultas no salen del servidor. Nadie recibe la mano ni la biblioteca de otra persona, así que mirar el tráfico de red no sirve para hacer trampas.', 'Cada sala es un Durable Object de Cloudflare: mantiene las conexiones y la partida, y se duerme cuando nadie mueve ficha.'],
      en: ['It isn’t a rules engine: as on a physical table, people apply the rules. The program keeps track of what the table would.', 'Hidden cards never leave the server. Nobody receives another player’s hand or library, so watching network traffic won’t help anyone cheat.', 'Each room is a Cloudflare Durable Object. It holds the connections and the game, and sleeps while nobody is making a move.'],
    },
    stack: 'TypeScript, React, WebSockets, WebRTC, Cloudflare Workers, Vitest, Playwright',
    note: { es: 'Modo Comando es un proyecto de fans, no oficial y sin relación con Wizards of the Coast. Las cartas de las capturas son inventadas.', en: 'Modo Comando is an unofficial fan project with no connection to Wizards of the Coast. The cards in the screenshots are invented.' },
  },
  {
    id: 'nuestra-boda', name: 'Nuestra Boda', theme: 'wine', cover: 'boda-mesas', phone: 'boda-movil',
    forWho: { es: 'parejas que organizan su boda', en: 'couples planning their wedding' },
    summary: {
      es: 'Presupuesto, sitios, invitados, mesas y tareas en un solo lugar. La pareja comparte una cuenta y los cambios aparecen al momento en los dos móviles.',
      en: 'Budget, venues, guests, tables and tasks in one place. The couple shares an account, and changes show up straight away on both phones.',
    },
    coverAlt: { es: 'Plano de mesas de Nuestra Boda con seis mesas redondas y los invitados sentados', en: 'Nuestra Boda seating plan with six round tables and seated guests' },
    phoneAlt: { es: 'Resumen de la boda en un teléfono', en: 'Wedding overview on a phone' },
    shots: [
      { img: 'boda-resumen', es: 'El resumen compara el presupuesto con lo previsto y calcula cuánto se puede gastar por invitado.', en: 'The overview compares the budget with planned costs and works out how much there is to spend per guest.' },
      { img: 'boda-gastos', es: 'Cada gasto tiene su estimación, su precio real, lo pagado y la fecha límite.', en: 'Each expense has an estimate, a real price, the amount paid and a due date.' },
    ],
    how: {
      es: ['El servidor es Node.js sin ninguna dependencia, y la app cabe en un solo fichero. Para ponerlo en marcha basta un comando.', 'Cada boda solo ve sus datos. Las contraseñas se guardan con scrypt, los intentos están limitados y las escrituras de otras webs se rechazan.', 'El reparto automático de mesas agrupa a la gente por familia o amistad y tiene en cuenta las notas de cada invitado.'],
      en: ['The server is Node.js with no dependencies at all, and the app fits in a single file. One command starts it.', 'Each wedding sees only its own data. Passwords are stored with scrypt, login attempts are limited, and writes from other sites are rejected.', 'Automatic seating groups people by family or friendship and takes the notes on each guest into account.'],
    },
    stack: 'Node.js, JavaScript, HTML, CSS, Docker, GitHub Actions',
  },
]

export const others = [
  { name: 'EPUB Drop', url: 'https://github.com/Merigu10/epubdrop', es: 'Pasa libros entre un iPhone y un lector con KOReader por wifi: escaneas un código QR y se abre una página para enviarlos o recibirlos. Escrito en Lua.', en: 'Moves books between an iPhone and a KOReader e-reader over Wi-Fi: scan a QR code and a page opens to send or receive them. Written in Lua.' },
  { name: { es: 'Progresión del Alzheimer con grafos', en: 'Alzheimer’s progression with graphs' }, url: 'https://github.com/Merigu10/tfm-gnn-public', es: 'Mi trabajo de fin de máster: redes neuronales de grafos que combinan biomarcadores, neuroimagen y datos sociales de la cohorte ADNI. Python y PyTorch Geometric.', en: 'My master’s thesis: graph neural networks that combine biomarkers, brain imaging and social data from the ADNI cohort. Python and PyTorch Geometric.' },
  { name: 'micro-anim-kit', url: 'https://github.com/Merigu10/micro-anim-kit', es: 'Microanimaciones para paneles de control, sin dependencias: entradas, cambios de estado y partículas. React y TypeScript.', en: 'Micro-animations for dashboards with no dependencies: entrances, state changes and particles. React and TypeScript.' },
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
