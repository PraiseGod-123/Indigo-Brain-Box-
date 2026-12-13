// Sidebar menu: sections, labels, icons and routes.

export const navSections = [
  {
    title: 'Discover',
    items: [
      { to: '/app', label: 'Home', icon: 'ti-layout-dashboard', end: true },
      { to: '/app/chat', label: 'Chat with Indigo', icon: 'ti-message-chatbot' },
      { to: '/app/ideas', label: 'Idea Box', icon: 'ti-bulb', badge: 'ideas' },
    ],
  },
  {
    title: 'Build',
    items: [
      { to: '/app/roadmaps', label: 'Roadmaps', icon: 'ti-route' },
      { to: '/app/validate', label: 'Validate', icon: 'ti-shield-check' },
      { to: '/app/estimate', label: 'Estimate', icon: 'ti-calculator' },
      { to: '/app/business-plan', label: 'Business Plan', icon: 'ti-file-text' },
    ],
  },
  {
    title: 'Grow',
    items: [
      { to: '/app/marketing', label: 'Marketing', icon: 'ti-speakerphone' },
      { to: '/app/funding', label: 'Funding', icon: 'ti-coin' },
      { to: '/app/learn', label: 'Learn', icon: 'ti-book' },
    ],
  },
  {
    title: 'Account',
    items: [
      { to: '/app/profile', label: 'Profile', icon: 'ti-user-circle' },
      { to: '/app/billing', label: 'Plan & Billing', icon: 'ti-credit-card' },
      { to: '/app/settings', label: 'Settings', icon: 'ti-settings' },
    ],
  },
];

export const allNavItems = navSections.flatMap((s) => s.items);