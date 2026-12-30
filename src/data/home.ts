export const WORKFLOW_DEMO = [
  {
    label: 'Incoming enquiry',
    actor: 'Website',
    summary: '“We need a new online shop. Can you also help people find it?”',
    rule: 'Keep the original question alongside the contact details.',
  },
  {
    label: 'Validate details',
    actor: 'Form check',
    summary: 'Check for a reply address and a description of the project.',
    rule: 'If the address is missing, ask for it before continuing.',
  },
  {
    label: 'Qualify and route',
    actor: 'Routing rule',
    summary: 'The shop needs a product team. The search question also needs a marketing review.',
    rule: 'Leave unclear requests for a person to assign.',
  },
  {
    label: 'Draft response',
    actor: 'AI assistant',
    summary:
      '“Which platform runs your shop today? Which products would you like customers to find first?”',
    rule: 'Keep the draft internal. Leave prices and deadlines for a person to discuss.',
  },
  {
    label: 'Human review',
    actor: 'Studio lead',
    summary: 'A reviewer checks the questions, edits the draft and decides whether to send it.',
    rule: 'Hold the draft until someone approves it.',
  },
  {
    label: 'CRM record',
    actor: 'Sales team',
    summary: 'Record the scope, who owns the enquiry and the next question for the customer.',
    rule: 'Flag a failed update for manual follow-up.',
  },
];
export const PROCESS_STEPS = [
  {
    title: 'Diagnose',
    output: 'Project brief',
    description: 'Which customer action matters most, and what gets in the way today?',
  },
  {
    title: 'Plan',
    output: 'Scope and measures',
    description: 'Choose the first change to make and decide how to judge its effect.',
  },
  {
    title: 'Build',
    output: 'Working draft',
    description: 'Try the page, campaign or workflow before approving the next step.',
  },
  {
    title: 'Improve',
    output: 'Review and next steps',
    description: 'Compare what happened with the starting point. Decide what to keep or change.',
  },
];
export const HOME_FAQS = [
  {
    q: 'Can I start with one service?',
    a: 'Start with the task you want to change, such as rebuilding a checkout or improving local search. Use the service pages to narrow the scope.',
  },
  {
    q: 'What should I include in a brief?',
    a: 'Include your current website, who you want to reach and the action you want them to take. Mention any tools or deadlines that affect the project.',
  },
  {
    q: 'Who reviews an AI-generated reply?',
    a: 'In the example above, a studio lead checks each draft before it can go to a customer. Approval rules depend on the workflow you choose.',
  },
  {
    q: 'Will this form contact AdGrowTech?',
    a: 'No. This preview only checks the details in your browser. The published business contact details appear beside the form.',
  },
];
