/**
 * Featured projects data.
 * Replace `githubUrl` and `liveUrl` from `null` to your real repository / live URLs
 * whenever they are ready to publish.
 */
export const projects = [
  {
    id: 'event-management-system',
    title: 'Event Management System',
    category: 'React',
    technologies: ['React.js', 'Material UI'],
    description:
      'A frontend application for managing events with event creation, viewing and event details.',
    highlights: [
      'Create and organise upcoming events through structured forms.',
      'Browse event listings with clear, responsive card layouts.',
      'Inspect dedicated event details using Material UI components.',
    ],
    previewType: 'events',
    accent: '#8b5cf6',
    accentSecondary: '#22d3ee',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'random-joke-generator',
    title: 'Random Joke Generator',
    category: 'JavaScript',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript', 'API Integration'],
    description:
      'A web application that fetches and displays random jokes using an external API.',
    highlights: [
      'Fetches fresh jokes dynamically from an external API endpoint.',
      'Clean, modern interface styled with Tailwind CSS.',
      'Responsive experience across desktop and mobile screens.',
    ],
    previewType: 'jokes',
    accent: '#22d3ee',
    accentSecondary: '#3b82f6',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    category: 'JavaScript',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'An interactive browser-based game.',
    highlights: [
      'Turn-based two-player gameplay directly in the browser.',
      'Win and draw detection with crisp visual feedback.',
      'Quick reset control for seamless replayability.',
    ],
    previewType: 'tictactoe',
    accent: '#a78bfa',
    accentSecondary: '#60a5fa',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'bitzey-food-delivery',
    title: 'Bitzey Food Delivery Website',
    category: 'HTML & CSS',
    technologies: ['HTML', 'CSS'],
    description: 'A food delivery website with a user-friendly interface.',
    highlights: [
      'Intuitive layout designed around browsing menus and dishes.',
      'Clear visual hierarchy guiding users through featured food items.',
      'Clean styling focused on readability and ease of navigation.',
    ],
    previewType: 'food',
    accent: '#f97316',
    accentSecondary: '#a78bfa',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'furniture-website',
    title: 'Furniture Website',
    category: 'HTML & CSS',
    technologies: ['HTML', 'CSS'],
    description:
      'A responsive furniture website with a modern product-focused design.',
    highlights: [
      'Modern product showcase highlighting furniture collections.',
      'Responsive grid layout adapting gracefully to screen sizes.',
      'Balanced typography and spacing for a refined storefront feel.',
    ],
    previewType: 'furniture',
    accent: '#38bdf8',
    accentSecondary: '#818cf8',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'JavaScript',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A personal website showcasing development skills and projects.',
    highlights: [
      'Structured sections highlighting skills, background and projects.',
      'Interactive UI enhancements crafted with vanilla JavaScript.',
      'Clean developer-focused visual presentation.',
    ],
    previewType: 'portfolio',
    accent: '#3b82f6',
    accentSecondary: '#22d3ee',
    githubUrl: null,
    liveUrl: null,
  },
];

export const projectCategories = ['All', 'React', 'JavaScript', 'HTML & CSS'];
