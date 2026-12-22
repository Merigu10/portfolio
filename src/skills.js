// La esfera de la portada. `weight` da más tamaño y más superficie a las áreas principales;
// `at` es el centro del grupo en la esfera: [longitud, latitud] en grados.
export const skillAreas = [
  { id: 'testing', name: { es: 'Testing', en: 'Testing' }, color: '#efb83f', weight: 1.3, at: [0, 4],
    items: ['Cypress', 'Jest', 'Playwright', 'Vitest', 'IRIS UnitTest', 'Xray', { es: 'Unitarias', en: 'Unit' }, { es: 'Integración', en: 'Integration' }, 'End-to-end', { es: 'Exploratorias', en: 'Exploratory' }] },
  { id: 'backend', name: { es: 'Backend', en: 'Backend' }, color: '#86d3a8', weight: 1.3, at: [125, 4],
    items: ['Java', 'ObjectScript', 'InterSystems IRIS', 'Spring Boot', 'Node.js', 'SQL', { es: 'APIs REST', en: 'REST APIs' }, 'WebSockets'] },
  { id: 'ai', name: { es: 'IA y agentes', en: 'AI and agents' }, color: '#f2aab3', weight: 1, at: [-118, 4],
    items: ['Claude Code', { es: 'Agentes', en: 'Agents' }, 'Skills', 'Python', 'PyTorch', 'GNN', 'Pandas'] },
  { id: 'web', name: { es: 'Web', en: 'Web' }, color: '#9dbcff', weight: 1, at: [60, -62],
    items: ['TypeScript', 'React', 'JavaScript', 'HTML', 'CSS'] },
  { id: 'deploy', name: { es: 'Despliegue', en: 'Deployment' }, color: '#d5dbe7', weight: 1, at: [60, 64],
    items: ['Docker', 'GitHub Actions', 'Cloudflare', 'Git'] },
]
