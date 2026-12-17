import {
  AlertTriangle,
  Binary,
  BookOpen,
  Boxes,
  Braces,
  Briefcase,
  Calculator,
  Code,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Link,
  ListChecks,
  ListTree,
  Network,
  Puzzle,
  Search,
  Server,
  Sparkles,
  Type,
} from 'lucide-react';
import { TOPICS } from './topics.js';

/** The shared 12-colour module palette, in cycle order. */
export const MODULE_PALETTE = [
  'orange', 'violet', 'blue', 'fuchsia', 'cyan', 'rose',
  'gold', 'emerald', 'indigo', 'lime', 'sky', 'stone',
];

const TOPIC_ICONS = {
  java: Code,
  dsa: GitBranch,
  sql: Database,
  backend: Server,
  cs: Cpu,
  placement: Briefcase,
  aptitude: Calculator,
};

/** Small keyword map: the first matching rule wins, then the topic fallback. */
const ICON_RULES = [
  [/fundamental|introduction|basics/i, BookOpen],
  [/array|matrix|pattern/i, Boxes],
  [/string|operator|variable|data type|scope|command/i, Type],
  [/linked list|pointers?/i, Link],
  [/tree|graph|recursion|backtracking/i, Network],
  [/search|two pointer|sliding|prefix/i, Search],
  [/sort|greedy|dynamic|heap|stack|queue/i, Layers],
  [/collection|hash|bit|math/i, Binary],
  [/exception|error/i, AlertTriangle],
  [/modern|advanced|feature/i, Sparkles],
  [/spring|backend|project|jdbc|database|sql/i, Database],
  [/interview|company|placement|aptitude|revision/i, Briefcase],
  [/module|syllabus|checklist/i, ListChecks],
  [/outline|structure/i, ListTree],
  [/method|function|lambda/i, Braces],
  [/oop|object|class|design|pattern/i, Puzzle],
];

export function moduleIcon(title = '', topic = null) {
  for (const [rule, icon] of ICON_RULES) {
    if (rule.test(title)) return icon;
  }
  return TOPIC_ICONS[topic] ?? TOPICS[topic]?.icon ?? BookOpen;
}

export function moduleColor(entity) {
  if (entity?.color) return entity.color;
  // Auto view fallback before a colour is saved: position in the palette.
  const order = Number(entity?.order ?? 0);
  return MODULE_PALETTE[(Math.max(order, 1) - 1) % MODULE_PALETTE.length];
}
