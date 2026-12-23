// `core: true` marca el núcleo de trabajo (se muestra resaltado).
export const skillsCategories = [
  {
    key: 'languages',
    items: [
      { name: 'PHP', core: true },
      { name: 'JavaScript', core: true },
      { name: 'TypeScript', core: true },
      { name: 'Python', core: true },
      { name: 'Java' },
    ],
  },
  {
    key: 'frameworks',
    items: [
      { name: 'Laravel', core: true },
      { name: 'Angular', core: true },
      { name: 'React', core: true },
      { name: 'Vue.js', core: true },
      { name: 'Next.js' },
      { name: 'NestJS' },
      { name: 'Electron' },
      { name: 'Capacitor' },
      { name: 'Node.js', core: true },
      { name: 'Express.js' },
      { name: 'Flask' },
      { name: 'FastAPI' },
      { name: 'Spring' },
    ],
  },
  {
    key: 'web',
    items: [
      { name: 'TailwindCSS', core: true },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Bootstrap' },
      { name: 'WordPress' },
    ],
  },
  {
    key: 'dbDevops',
    items: [
      { name: 'MySQL', core: true },
      { name: 'Docker', core: true },
      { name: 'Git', core: true },
      { name: 'PostgreSQL' },
      { name: 'MariaDB' },
      { name: 'Redis' },
      { name: 'Nginx' },
      { name: 'GitHub Actions' },
      { name: 'Linux' },
      { name: 'Plesk' },
      { name: 'GitHub' },
      { name: 'Jira' },
    ],
  },
  {
    key: 'data',
    items: [
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Scikit-learn' },
      { name: 'Matplotlib' },
      { name: 'Plotly' },
      { name: 'Power BI' },
    ],
  },
]

export const techCount = skillsCategories.reduce((sum, c) => sum + c.items.length, 0)
