import { platformIllustrations } from './platform-illustrations';

export type StageBadge = 'In' | 'Validate only' | 'Planned' | 'Out';

export interface LifecycleStage {
  num: number;
  name: string;
  badge: StageBadge;
  note?: string;
}

export interface WorkflowOffering {
  num: number;
  name: string;
  offerings: string[];
}

export interface WorkflowGroup {
  title: string;
  stageNums: [number, number];
  imageAlt: string;
  imageSrc: string;
  imageFirst: boolean;
}

export const workflowGroups: WorkflowGroup[] = [
  {
    title: 'Research & Strategy',
    stageNums: [1, 2],
    imageAlt: platformIllustrations.workflow.research.alt,
    imageSrc: platformIllustrations.workflow.research.src,
    imageFirst: false,
  },
  {
    title: 'Structure & Logic',
    stageNums: [3, 4],
    imageAlt: platformIllustrations.workflow.structure.alt,
    imageSrc: platformIllustrations.workflow.structure.src,
    imageFirst: true,
  },
  {
    title: 'Design & Systems',
    stageNums: [5, 6],
    imageAlt: platformIllustrations.workflow.design.alt,
    imageSrc: platformIllustrations.workflow.design.src,
    imageFirst: false,
  },
  {
    title: 'Handoff & Writing',
    stageNums: [7, 8],
    imageAlt: platformIllustrations.workflow.handoff.alt,
    imageSrc: platformIllustrations.workflow.handoff.src,
    imageFirst: true,
  },
];

/** v1 honest scope — used on Docs */
export const lifecycleStages: LifecycleStage[] = [
  { num: 1, name: 'Discovery & user research', badge: 'Out', note: 'Research feeds context — not in pipeline' },
  { num: 2, name: 'Information architecture & strategy', badge: 'Out', note: 'IA strategy stays human-led' },
  { num: 3, name: 'Wireframing & ideation', badge: 'Planned', note: 'Component inventory read — planned surface' },
  { num: 4, name: 'Visual design & design systems', badge: 'In', note: 'Brief → validated tokens & scaffold' },
  { num: 5, name: 'Prototyping & interaction design', badge: 'Out', note: 'External canvas tools' },
  { num: 6, name: 'Usability testing & validation', badge: 'Validate only', note: 'MCP audit mode — no auto-fix' },
  { num: 7, name: 'Design-to-dev handoff', badge: 'In', note: 'Validated spec snippet out' },
  { num: 8, name: 'UX writing & content design', badge: 'Out', note: 'Voice and strategy stay human' },
];

/** Full production offering — used on Platform */
export const productionWorkflowOfferings: WorkflowOffering[] = [
  {
    num: 1,
    name: 'Discovery & user research',
    offerings: [
      'Brief ingestion — interviews, surveys, tickets → design context',
      'AI synthesis with confidence labels',
      'Insights linked to git decisions',
    ],
  },
  {
    num: 2,
    name: 'Information architecture & strategy',
    offerings: [
      'AI sitemap and flow drafts from your pattern library',
      'Taxonomy validation against product vocabulary',
      'Strategy import → structured design context',
    ],
  },
  {
    num: 3,
    name: 'Wireframing & ideation',
    offerings: [
      'Layouts from your DS inventory via `list_components`',
      'Structural validation before visual polish',
      'Constraint filters — platform, a11y, business rules',
    ],
  },
  {
    num: 4,
    name: 'Visual design & design systems',
    offerings: [
      'Brand brief → validated DTCG tokens, multi-brand',
      'Component variants with 4-layer MCP gate',
      'Enterprise governance — approvals, audit trails',
    ],
  },
  {
    num: 5,
    name: 'Prototyping & interaction design',
    offerings: [
      'Figma MCP bidirectional sync',
      'Interaction specs — states, transitions, edge cases',
      'Prototype code validated against scaffold',
    ],
  },
  {
    num: 6,
    name: 'Usability testing & validation',
    offerings: [
      'WCAG and contrast auditing on every proposal',
      'DS consistency regression across repos',
      'Validate-only — flags issues; never auto-repair',
    ],
  },
  {
    num: 7,
    name: 'Design-to-dev handoff',
    offerings: [
      '`get_component_spec` → PR-ready snippets',
      'Code Connect sync with component architecture',
      'Drift detection — tokens vs production codebase',
    ],
  },
  {
    num: 8,
    name: 'UX writing & content design',
    offerings: [
      'Voice guide enforcement on microcopy',
      'Copy variants with tone scoring',
      'Content tokens in DTCG — voice validated like color',
    ],
  },
];

export const mcpTools = [
  { name: 'get_tokens', desc: 'Return token structure / DTCG scaffold' },
  { name: 'validate_output', desc: 'Run validation pipeline on proposed tokens or code' },
  { name: 'get_component_spec', desc: 'Return component architecture for a name' },
  { name: 'list_components', desc: 'Inventory scaffold components' },
  { name: 'get_guideline', desc: 'Return a design rule from context' },
  { name: 'get_context', desc: 'Return a named section from project context' },
];
