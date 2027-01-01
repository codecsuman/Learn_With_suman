import { Braces, Briefcase, Calculator, Coffee, Cpu, Database, FileCode2, GitBranch, Palette, Server } from 'lucide-react';

/**
 * Topic families. A [data-topic] wrapper re-points the CSS context tokens,
 * so components only read --ctx / --ctx-soft / --ctx-line.
 */
export const TOPICS = {
  java: {
    key: 'java',
    label: 'Java',
    icon: Coffee,
    order: 1,
    description: 'Core Java, OOP and language internals',
  },
  dsa: {
    key: 'dsa',
    label: 'DSA',
    icon: GitBranch,
    order: 2,
    description: 'Data structures and algorithms',
  },
  sql: {
    key: 'sql',
    label: 'SQL',
    icon: Database,
    order: 3,
    description: 'SQL and relational databases',
  },
  backend: {
    key: 'backend',
    label: 'Backend',
    icon: Server,
    order: 4,
    description: 'Spring, JDBC and backend projects',
  },
  cs: {
    key: 'cs',
    label: 'CS Fundamentals',
    icon: Cpu,
    order: 5,
    description: 'OS, DBMS, networks and software engineering',
  },
  placement: {
    key: 'placement',
    label: 'Placement',
    icon: Briefcase,
    order: 6,
    description: 'Interviews, company preparation and coding rounds',
  },
  aptitude: {
    key: 'aptitude',
    label: 'Aptitude',
    icon: Calculator,
    order: 7,
    description: 'Quantitative aptitude, reasoning and verbal ability',
  },
  html: {
    key: 'html',
    label: 'HTML',
    icon: FileCode2,
    order: 8,
    description: 'HTML structure, semantics, forms, accessibility and SEO',
  },
  css: {
    key: 'css',
    label: 'CSS',
    icon: Palette,
    order: 9,
    description: 'CSS styling, layouts, responsive design, animations and modern CSS',
  },
  javascript: {
    key: 'javascript',
    label: 'JavaScript',
    icon: Braces,
    order: 10,
    description: 'Development-focused JavaScript, browser APIs, Node.js and MERN projects',
  },
};

export const TOPIC_KEYS = Object.keys(TOPICS).sort((a, b) => TOPICS[a].order - TOPICS[b].order);

export function topicFor(value) {
  return TOPICS[value] ?? null;
}
