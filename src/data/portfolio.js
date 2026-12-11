// Edit the content here without changing the components or layout.
// Only include technologies, work, and results you can discuss confidently.
export const profile = {
  name: 'Gabriel Alves',
  email: 'galves3532@gmail.com',
  github: 'https://github.com/galvesbuddy',
  linkedin: 'https://www.linkedin.com/in/gabriel-alves-246058337/',
  location: 'Florida',
  university: 'University of Central Florida',
  degree: 'B.S. Computer Science',
  graduation: 'Graduated December 2026',
  introduction: 'I’m a Computer Science graduate from the University of Central Florida, focused on backend development, cloud infrastructure, and building reliable software.',
  about: [
    'I enjoy the work behind the interface: how data is stored, how services stay secure, and how a change makes its way into production.',
    'I have experience with AWS services, CI/CD pipelines, and backend security. In my projects, I focus on reliable data storage, input validation, and testing.',
    'I’m looking to begin my career in backend engineering or DevOps, working with a team that values clear code, thoughtful systems, and continuous learning.',
    'Outside of programming, I enjoy Magic: The Gathering, reading novels and manga, watching movies, good food, and traveling. I also like staying active through running and playing sports such as basketball and soccer.',
  ],
};

export const navigation = [
  { id: 'overview', label: 'Overview', icon: 'home' },
  { id: 'about', label: 'About me', icon: 'user' },
  { id: 'experience', label: 'Experience', icon: 'briefcase' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'skills', label: 'Technical skills', icon: 'code' },
];

export const experience = {
  title: 'Software Engineer',
  subtitle: 'Backend & Infrastructure Capstone',
  organization: 'U.S. Army Reserve & Defense Innovation Unit',
  context: 'Academic capstone · UCF',
  start: 'Jun 2026',
  end: 'Dec 2026',
  summary: 'Improved the security and delivery of existing AWS services through backend development, infrastructure remediation, and CI/CD automation.',
  achievements: [
    'Migrated deployment pipelines from static AWS IAM access keys to GitHub Actions OpenID Connect (OIDC), eliminating persistent deployment credentials.',
    'Reduced cloud security findings by approximately 80%, resolving nearly 5,000 findings and eliminating over 100 critical risks.',
    'Standardized deployment workflows across environments and resolved legacy Git branch divergence, supporting continuous delivery for 500+ active users.',
    'Implemented reusable authorization for two AWS Lambda file endpoints using verified Cognito identity and form assignments. Hardened password recovery to prevent unauthorized state changes and account enumeration.',
  ],
  technologies: ['AWS', 'GitHub Actions', 'OIDC', 'Lambda', 'Cognito', 'CI/CD'],
  highlights: [
    { value: '~80%', label: 'fewer security findings' },
    { value: '~5,000', label: 'findings resolved' },
    { value: '500+', label: 'active users supported' },
  ],
};

export const projects = [
  {
    id: 'reading-journal',
    name: 'Personal Reading Journal',
    category: 'Desktop application',
    description: 'An offline manga reading journal that keeps a personal library, reading progress, ratings, and reviews in one place. Built with Python, a themed desktop interface, and persistent SQLite storage.',
    technologies: ['Python', 'SQLite', 'Tkinter', 'ttkbootstrap'],
    features: [
      'Search titles, filter reading status, and sort by rating.',
      'Add and edit entries with input validation and draft protection.',
      'Delete selected entries together in a single database transaction.',
    ],
    notes: ['54 automated tests', 'Packaged for Windows'],
    github: 'https://github.com/galvesbuddy/personal-manga-reading-journal',
    // Leave empty when a project has no browser-based live demo.
    demo: null,
    screenshot: 'projects/reading-journal.png',
    screenshotAlt: 'Personal Reading Journal desktop app showing a searchable manga library and a selected entry’s review.',
  },
];

export const skillGroups = [
  { icon: 'code', title: 'Languages', skills: ['Python', 'C', 'SQL', 'JavaScript', 'Java'] },
  { icon: 'cloud', title: 'Cloud & delivery', skills: ['AWS (Lambda, IAM, Security Hub, Inspector)', 'Docker', 'GitHub Actions', 'CI/CD', 'OIDC'] },
  { icon: 'database', title: 'Databases', skills: ['SQLite', 'PostgreSQL', 'MongoDB'] },
  { icon: 'terminal', title: 'Tools & development', skills: ['React', 'Git', 'Bash', 'Linux CLI (basic)', 'Jira', 'VS Code', 'PlantUML'] },
];

// Vite substitutes BASE_URL for both root sites and /repository/ project sites.
export function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
