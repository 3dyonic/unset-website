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
    imageAlt: 'Clinical diagram of design discovery phase',
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXm2WT_kiIadcFAfkSXzvtt-mSqsul3sus8SEu5TXjK9nxHwRoWy-MdFpoB1fbF9MhkcxkT7_YN0P_m3Lpk7NB1oTNAyIpuu4OLKLQAOJB2tPxls1DG-ezARKSdhHZuL-qoubOKFbXwevZMaSPefUOyWXeM1WNCGWggoP4LQ0hgyH8x6MMKjseuBLPODrgdWE5_DIsH1ZEW5KXOML663glyvZV6sgj4M00JHgKPMkdyG3z5v6wGqskrKh2JBW7eghEFSzJ9T4MZ_k',
    imageFirst: false,
  },
  {
    title: 'Structure & Logic',
    stageNums: [3, 4],
    imageAlt: 'Clinical diagram of information architecture and taxonomy validation',
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCGvpp2dATBeuhUkkQ7DGjUVnowy9gwg3dKbi_UCHe48-2jcGpHQbkrkthNk5xI7RtOjSmnsxNMxAw-0g2BfDvAwuJx3VjZsD93Pdb9tnbZB9n85tpf33iAOPnR_ZkIgWsMK1vX2KOsOW5o8CYf1zdwzU3XGf1sr1GNmo4xUcomoAXPyS1Y8I2dFh7tx8nZMaMSop3BbNMcFm1HQ5-bOJhnjTQvKjJ9LqG8z3gP9dP9BUOdlEhoUMZH1xtYXYQsGlIuL4WNcDwsnmo',
    imageFirst: true,
  },
  {
    title: 'Design & Systems',
    stageNums: [5, 6],
    imageAlt: 'Clinical diagram of design systems and token validation',
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1kZK35no0vn0XBfm71lIKV07M_NW1ogFiBcb264g-mIyPtOMWBMPR5RsAqr0iZdhsQYj2rgoN0-drrT11cBgYqlSskoBD5RRKPkemmXxt-eOw4j0j9wIcVpbEuiIg3Sd2JtHh4IE3tP2qVWI5l0aRJPgKQItkPRBzhWYOpOj69-QFxleMBlxVpn_Gki9RR29_ISLrH0p1KyOhrgajPp8W_-CEWgiE26sYPEH22UIGK0AzxWix4mxb3NBUZXTRkrcskzjBCa0B784',
    imageFirst: false,
  },
  {
    title: 'Handoff & Writing',
    stageNums: [7, 8],
    imageAlt: 'Clinical diagram of wireframing and structural validation',
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAT-bwq_o_LTqEMCv8fpB1NURICt5q0pc1AOXu8iQHd9Mcs4PML_dMZ_BgaBB9ukY8326h1QFA0xrbCYzHN-kD9QjqGi3ZfSywnvtf_VD2jTws8yuVTloGzLUKSYrMezDq6sH9Lja_LyJGyZhVh7ZtUXEMsgzP4hjpP4pOsv3SMM5ceaxQIC0FfVOOmbzSzQxVWpW9L0U_xkwMNVXYVAHx8veD_LpNZjkumABdpzQC62g1w1bv_ihZjLERoz-bH-srD_s19lzMb_c8',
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
