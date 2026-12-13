// The step-by-step launch plan generated for each idea.
// In Step 7 the AI can personalise these steps; for now every idea uses this template.

export function buildRoadmap(idea) {
  const name = idea?.title?.toLowerCase() || 'your business';
  return [
    {
      id: 'market',
      title: 'Target market',
      icon: 'ti-users',
      steps: [
        { id: 'market-1', title: 'Describe your ideal customer', detail: `Who would buy from your ${name}? Write down their age, location, income and the problem you solve for them.` },
        { id: 'market-2', title: 'Talk to 10 potential customers', detail: 'Ask what they use today, what frustrates them, and what they would pay.' },
        { id: 'market-3', title: 'Study 3 competitors', detail: 'Note their prices, what customers praise, and what they complain about.' },
      ],
    },
    {
      id: 'model',
      title: 'Business model',
      icon: 'ti-building-store',
      steps: [
        { id: 'model-1', title: 'Decide what you sell and your price', detail: 'Pick 1–3 core offers. Price them from your costs plus a healthy margin (use Estimate).' },
        { id: 'model-2', title: 'Choose how customers buy', detail: 'Online orders, WhatsApp, a physical location, subscriptions, or a mix.' },
        { id: 'model-3', title: 'Pick a business name', detail: 'Check the name is free on social media and with your business registry (try Marketing → Name ideas).' },
      ],
    },
    {
      id: 'funding',
      title: 'Funding needed',
      icon: 'ti-coin',
      steps: [
        { id: 'funding-1', title: 'List your startup costs', detail: 'Equipment, stock, registration, branding and your first month of running costs.' },
        { id: 'funding-2', title: 'Work out your break-even point', detail: 'How many sales a month cover your costs? Estimate does the maths for you.' },
        { id: 'funding-3', title: 'Decide how to fund it', detail: 'Savings, family, a small loan, a grant or an investor (see Funding).' },
      ],
    },
    {
      id: 'marketing',
      title: 'Marketing & launch',
      icon: 'ti-speakerphone',
      steps: [
        { id: 'marketing-1', title: 'Set up your social pages and WhatsApp Business', detail: 'Use the same name, logo and bio everywhere.' },
        { id: 'marketing-2', title: 'Line up your first 10 customers', detail: 'Friends, family, colleagues and local groups. Offer a launch discount for reviews.' },
        { id: 'marketing-3', title: 'Launch and collect feedback', detail: 'Go live, ask every customer for feedback, and improve week by week.' },
      ],
    },
  ];
}

export const roadmapStepCount = (idea) => buildRoadmap(idea).reduce((n, phase) => n + phase.steps.length, 0);