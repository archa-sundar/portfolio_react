/**
 * Technical skills data organised by category.
 * Icon keys map to react-icons components inside SkillCard.jsx.
 */
export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Crafting responsive, accessible and interactive user interfaces.',
    accent: 'from-violet-500 to-cyan-400',
    skills: [
      { name: 'HTML5', icon: 'html5', color: '#E34F26', note: 'Semantic markup' },
      { name: 'CSS3', icon: 'css3', color: '#1572B6', note: 'Layouts & motion' },
      { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E', note: 'Interactive logic' },
      { name: 'React.js', icon: 'react', color: '#61DAFB', note: 'Component UI' },
      { name: 'Bootstrap', icon: 'bootstrap', color: '#7952B3', note: 'Grid systems' },
      { name: 'Tailwind CSS', icon: 'tailwind', color: '#38BDF8', note: 'Utility styling' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Building server-side logic and RESTful application workflows.',
    accent: 'from-blue-500 to-emerald-400',
    skills: [
      { name: 'Node.js', icon: 'node', color: '#5FA04E', note: 'Runtime environment' },
      { name: 'Express.js', icon: 'express', color: '#E2E8F0', note: 'Web framework' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    description: 'Designing document-based schemas and managing application data.',
    accent: 'from-emerald-400 to-cyan-400',
    skills: [
      { name: 'MongoDB', icon: 'mongodb', color: '#47A248', note: 'NoSQL database' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    description: 'Version control, collaboration and everyday development workflow.',
    accent: 'from-violet-500 to-blue-400',
    skills: [
      { name: 'Git', icon: 'git', color: '#F05032', note: 'Version control' },
      { name: 'GitHub', icon: 'github', color: '#F8FAFC', note: 'Code hosting' },
      { name: 'VS Code', icon: 'vscode', color: '#007ACC', note: 'Code editor' },
    ],
  },
];

export const allSkills = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({ ...skill, category: category.label }))
);
