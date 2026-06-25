/**
 * Platform illustrations — sourced from Stitch project 7074761554730238263
 * Screen: Unset — Platform (Updated Workflow) · 9b684895e797422c80bfc4d58b10eb01
 *
 * Assets live in public/images/platform/ (local copies; remote Google CDN URLs
 * are unreliable in dev and production hotlink contexts).
 */
export const platformIllustrations = {
  hero: {
    src: '/images/platform/hero.jpg',
    alt: 'LLM proposes, MCP validates, git receives validated output',
  },
  console: {
    src: '/images/platform/console.jpg',
    alt: 'Unset validation console showing pass and draft PR statuses',
  },
  trust: {
    l3: {
      src: '/images/platform/trust-l3.jpg',
      alt: 'Level 3 auto-merge trust',
    },
    l2: {
      src: '/images/platform/trust-l2.jpg',
      alt: 'Level 2 draft PR trust',
    },
    l1: {
      src: '/images/platform/trust-l1.jpg',
      alt: 'Level 1 suggest-only trust',
    },
  },
  workflow: {
    research: {
      src: '/images/platform/workflow-research.jpg',
      alt: 'Research and strategy workflow phase',
    },
    structure: {
      src: '/images/platform/workflow-structure.jpg',
      alt: 'Structure and logic workflow phase',
    },
    design: {
      src: '/images/platform/workflow-design.jpg',
      alt: 'Design and systems workflow phase',
    },
    handoff: {
      src: '/images/platform/workflow-handoff.jpg',
      alt: 'Handoff and writing workflow phase',
    },
  },
} as const;
