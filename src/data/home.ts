export interface WorkflowStep {
  id: string;
  step: string;
  label: string;
  actor: string;
  summary: string;
  samplePayload: string;
  fallbackRule: string;
}

export const HERO_COPY = {
  eyebrow: 'Digital growth studio · Bhopal, India',
  headlineLine1: 'Growth,',
  headlineLine2: 'engineered.',
  lead: 'Marketing, digital products and intelligent workflows. One team, working toward the same business goal.',
  primaryCta: { label: 'Discuss your project', href: '/contact' },
  secondaryCta: { label: 'Explore our work', href: '/work' },
  signalCaption: '01 / Signal in motion',
} as const;

export const PROOF_STRIP = {
  label: 'Three disciplines. One direction.',
  disciplines: ['Demand generation', 'Digital products', 'AI automation'],
} as const;

export const WORKFLOW_DEMO: {
  eyebrow: string;
  headline: string;
  intro: string;
  badge: string;
  disclaimer: string;
  steps: WorkflowStep[];
} = {
  eyebrow: '04 / AI automation in action',
  headline: 'Give repetitive work a better path.',
  intro:
    'An illustrative six-stage enquiry workflow showing how validation, routing and human review work together without blind automation.',
  badge: 'Example workflow · Demo data only',
  disclaimer:
    'Illustrative example using synthetic sample data. No live AdGrowTech integration or external data transmission.',
  steps: [
    {
      id: 'inquiry',
      step: '01',
      label: 'Incoming inquiry',
      actor: 'Web / WhatsApp',
      summary: 'A prospective client submits a project note with service interest and contact details.',
      samplePayload: 'Sample: "Need e-commerce UX refresh + search visibility for Q2."',
      fallbackRule: 'If channel metadata is missing, tag source as "Direct / Unattributed".',
    },
    {
      id: 'validate',
      step: '02',
      label: 'Validate details',
      actor: 'Schema check',
      summary: 'Required fields, email syntax and spam signals are checked before routing.',
      samplePayload: 'Check: Name present, valid email domain, non-empty scope note.',
      fallbackRule: 'Incomplete submissions prompt the user inline; zero silent drops.',
    },
    {
      id: 'qualify',
      step: '03',
      label: 'Qualify / route',
      actor: 'Routing rule',
      summary: 'Enquiry is matched to Growth Marketing, Digital Products or AI Automation.',
      samplePayload: 'Route: Digital Products + Growth Marketing lead.',
      fallbackRule: 'Ambiguous requests route to general studio triage.',
    },
    {
      id: 'draft',
      step: '04',
      label: 'Draft response',
      actor: 'Assistant draft',
      summary: 'A concise, context-aware acknowledgement draft is prepared for internal review.',
      samplePayload: 'Draft: Confirms scope received and proposes 2 discovery questions.',
      fallbackRule: 'Never auto-sends pricing or timeline commitments.',
    },
    {
      id: 'review',
      step: '05',
      label: 'Review & handoff',
      actor: 'Human approval',
      summary: 'A studio lead reviews, edits and approves the reply before any message leaves.',
      samplePayload: 'Status: Approved by studio owner after 1-minute check.',
      fallbackRule: 'Unreviewed drafts expire to manual inbox queue.',
    },
    {
      id: 'crm',
      step: '06',
      label: 'CRM record',
      actor: 'Structured log',
      summary: 'Approved summary, category and next step are logged cleanly in the CRM.',
      samplePayload: 'Record: Status = Discovery, Owner = Assigned, Follow-up = Scheduled.',
      fallbackRule: 'Retry queue alerts admin if CRM API is temporarily unreachable.',
    },
  ],
};

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  output: string;
}

export const PROCESS_STEPS: {
  eyebrow: string;
  headline: string;
  note: string;
  stages: ProcessStage[];
} = {
  eyebrow: '05 / How we work',
  headline: 'Clear decisions. Carefully executed.',
  note: 'Proposed four-stage engagement model; specific timelines and milestones are agreed per scope.',
  stages: [
    {
      number: '01',
      title: 'Diagnose',
      description: 'Understand the business goal, current digital setup, analytics hygiene and constraints.',
      output: 'Proposed output: Baseline audit & brief',
    },
    {
      number: '02',
      title: 'Plan',
      description: 'Identify prioritized scope, technical architecture and agreed success measures.',
      output: 'Proposed output: Roadmap & agreed measures',
    },
    {
      number: '03',
      title: 'Build',
      description: 'Implement approved design, engineering, campaigns and workflow integrations with review checkpoints.',
      output: 'Proposed output: Reviewable deliverables',
    },
    {
      number: '04',
      title: 'Improve',
      description: 'Evaluate actual performance against baseline and iterate where data justifies change.',
      output: 'Proposed output: Agreed reporting & next steps',
    },
  ],
};

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: 'How do the three disciplines work together?',
    a: 'Marketing, digital products and AI automation are planned as one system. Campaigns send traffic to fast, clear pages, and enquiries route cleanly into your CRM without manual friction.',
  },
  {
    q: 'Can we start with a single service pillar?',
    a: 'Yes. Many engagements begin with one immediate priority—such as a website rebuild, search visibility or lead-routing automation—and expand only when the baseline is working.',
  },
  {
    q: 'What happens after we submit an enquiry?',
    a: 'In this private pitch preview, the form validates locally and does not transmit data. In production, submissions are reviewed by the studio team to confirm scope and schedule a discovery call.',
  },
  {
    q: 'Do you use AI to replace human strategy or client communication?',
    a: 'No. AI workflows handle repetitive sorting, formatting and draft preparation, while strategy, creative direction and client commitments remain human-led.',
  },
  {
    q: 'What assets are needed before launching a public case study?',
    a: 'Client permission, verified scope, authentic screenshots or deliverables, and any confirmed outcomes. Where those are not yet cleared, only public scope summaries are shown.',
  },
];
