export type TechGroupKey = 'frontend' | 'backend' | 'database' | 'tools';

export interface TechItem {
  id: string;
  name: string;
  group: TechGroupKey;
  brandColor: string;
}

export const techStackData: TechItem[] = [
  // Frontend
  { id: 'html5', name: 'HTML5', group: 'frontend', brandColor: '#E34F26' },
  { id: 'css3', name: 'CSS3', group: 'frontend', brandColor: '#1572B6' },
  { id: 'javascript', name: 'JavaScript', group: 'frontend', brandColor: '#F7DF1E' },
  { id: 'react', name: 'React.js', group: 'frontend', brandColor: '#61DAFB' },
  { id: 'tailwind', name: 'Tailwind CSS', group: 'frontend', brandColor: '#06B6D4' },

  // Backend
  { id: 'php', name: 'PHP', group: 'backend', brandColor: '#777BB4' },
  { id: 'laravel', name: 'Laravel', group: 'backend', brandColor: '#FF2D20' },
  { id: 'nodejs', name: 'Node.js', group: 'backend', brandColor: '#339933' },
  { id: 'rest-api', name: 'REST APIs', group: 'backend', brandColor: '#22C55E' },
  { id: 'websockets', name: 'WebSockets', group: 'backend', brandColor: '#8B5CF6' },

  // Database
  { id: 'mysql', name: 'MySQL', group: 'database', brandColor: '#4479A1' },

  // Tools & Design
  { id: 'git', name: 'Git', group: 'tools', brandColor: '#F05032' },
  { id: 'github', name: 'GitHub', group: 'tools', brandColor: '#181717' },
  { id: 'vscode', name: 'VS Code', group: 'tools', brandColor: '#007ACC' },
  { id: 'figma', name: 'Figma', group: 'tools', brandColor: '#F24E1E' },
  { id: 'postman', name: 'Postman', group: 'tools', brandColor: '#FF6C37' },
];
