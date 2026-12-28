export const floatingIdeas = [
  { text: 'Solar charging kiosks', className: 'hm-float hm-float-1' },
  { text: 'Mobile pet grooming', className: 'hm-float hm-float-2' },
  { text: 'Kids coding club', className: 'hm-float hm-float-3' },
  { text: 'Plant-based catering', className: 'hm-float hm-float-4' },
];

export const sampleIdeas = {
  Tech: [
    { name: 'Phone repair and resale hub', line: 'Fix, refurbish and resell used phones with a warranty people trust.', why: 'You like tech, and it starts with a small workbench and good word of mouth.' },
    { name: 'Website studio for small shops', line: 'Build simple sites for salons and shops that are not online yet.', why: 'Every street has businesses that need to be found online.' },
  ],
  Food: [
    { name: 'Home-cooked lunch deliveries', line: 'Fresh, home-style lunches for office workers, ordered by the week.', why: 'You can start from your own kitchen with a small budget.' },
    { name: 'Plant-based catering', line: 'Office lunches and events, fresh and local, on a weekly plan.', why: 'Demand for healthy food at work keeps growing.' },
  ],
  Fashion: [
    { name: 'Made-to-measure workwear', line: 'Smart, comfortable outfits tailored from a few photos and measurements.', why: 'You can partner with a local tailor before buying any machines.' },
    { name: 'Pre-loved designer marketplace', line: 'Authenticated second-hand pieces, sold with care and a story.', why: 'You need taste and trust more than stock.' },
  ],
  Health: [
    { name: 'Mobile physiotherapy', line: 'Sessions at home for older adults and people recovering from injury.', why: 'Families will pay to avoid long trips and waiting rooms.' },
    { name: 'Corporate wellness days', line: 'Fitness, nutrition and stress clinics brought to the workplace.', why: 'One company can become many repeat bookings.' },
  ],
  Education: [
    { name: 'Kids coding club', line: 'After-school classes where children build their first games and apps.', why: 'Parents look for skills that prepare children for the future.' },
    { name: 'Exam prep pods', line: 'Small, focused study groups led by top students.', why: 'It starts with one room and a few great tutors.' },
  ],
  Farming: [
    { name: 'Solar cold storage', line: 'Keep farmers’ produce fresh for longer, rented by the crate.', why: 'It solves a daily problem that costs farmers money.' },
    { name: 'Urban microgreens', line: 'Grow-to-order greens for restaurants, harvested the same morning.', why: 'You can grow them on a shelf, indoors, in weeks.' },
  ],
};

export const stepIcons = {
  find: ['M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3', 'M9.7 17l4.6 0', 'M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7'],
  keep: ['M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5', 'M12 12l8 -4.5', 'M12 12l0 9', 'M12 12l-8 -4.5'],
  test: ['M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06', 'M15 19l2 2l4 -4'],
  count: ['M4 19l16 0', 'M4 15l4 -6l4 2l4 -5l4 4'],
  plan: ['M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4', 'M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5'],
  grow: ['M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3', 'M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3', 'M14 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0'],
};

export const steps = [
  { id: 'find', title: 'Find', kicker: 'Find the idea', heading: 'Ideas made for you, not for everyone', text: 'Chat with Indigo about what you love, what you are good at, your budget and where you live. It suggests business ideas that genuinely fit your life.' },
  { id: 'keep', title: 'Keep', kicker: 'Keep it', heading: 'Every idea you find, saved', text: 'Ideas Indigo generates, ideas you keep and ideas you are using live together in your Idea Box, ready whenever you are.' },
  { id: 'test', title: 'Test', kicker: 'Test it', heading: 'Know if it can work before you spend', text: 'Validate checks your idea against your market, your competition, your skills and your budget, and tells you how to test it cheaply.' },
  { id: 'count', title: 'Count', kicker: 'Count it', heading: 'Real numbers, in your own currency', text: 'Estimate works out what it costs to start, what it costs to run and when you could break even, for your city and your currency.' },
  { id: 'plan', title: 'Plan', kicker: 'Plan it', heading: 'A clear road, one step at a time', text: 'Roadmaps break the launch into small steps, and Business plan writes it all up properly, ready to share or print.' },
  { id: 'grow', title: 'Grow', kicker: 'Grow it', heading: 'Customers, funding and skills', text: 'Marketing helps you reach your first customers, Funding points you to ways to raise money, and Learn teaches you the skills along the way.' },
];

export const ideaBoxPreview = [
  { name: 'Generated', dot: '#c3bcf5', items: ['Kids coding club', 'Solar cold storage', 'Exam prep pods'] },
  { name: 'Kept', dot: '#9fe1cb', items: ['Home-cooked lunch deliveries', 'Mobile physiotherapy'] },
  { name: 'In use', dot: '#8b7ff0', items: ['Made-to-measure workwear'] },
];

export const validationPreview = [
  { label: 'Demand near you', verdict: 'Strong', width: 86, color: '#9fe1cb' },
  { label: 'Competition', verdict: 'Moderate', width: 58, color: '#c3bcf5' },
  { label: 'Fits your skills', verdict: 'Strong', width: 90, color: '#9fe1cb' },
  { label: 'Fits your budget', verdict: 'Good', width: 74, color: '#8b7ff0' },
];

// Example rates for the demo only. Real estimates will use live rates.
export const demoCurrencies = {
  NGN: { symbol: '₦', rate: 1500 },
  USD: { symbol: '$', rate: 1 },
  GBP: { symbol: '£', rate: 0.8 },
  EUR: { symbol: '€', rate: 0.92 },
};

export const estimatePreview = [
  { label: 'To start', usd: 400 },
  { label: 'Running costs a month', usd: 150 },
  { label: 'Price per lunch', usd: 4 },
  { label: 'Break even', text: 'Month 3' },
];

export const roadmapPreview = [
  { text: 'Choose your menu and price', done: true },
  { text: 'Test with ten customers', done: true },
  { text: 'Register your business name', done: true },
  { text: 'Set up ordering on WhatsApp', done: false },
  { text: 'Buy delivery packaging', done: false },
  { text: 'Launch to the first office', done: false },
];

export const growPreview = [
  { title: 'Marketing', text: 'A launch plan and posts to win your first customers.', icon: ['M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2', 'M16 3.13a4 4 0 0 1 0 7.75', 'M21 21v-2a4 4 0 0 0 -3 -3.85'] },
  { title: 'Funding', text: 'Grants, loans and investors that match your idea.', icon: ['M4 19l16 0', 'M4 15l4 -6l4 2l4 -5l4 4'] },
  { title: 'Learn', text: 'Short lessons on pricing, sales and money.', icon: ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M3.6 9h16.8', 'M3.6 15h16.8', 'M11.5 3a17 17 0 0 0 0 18', 'M12.5 3a17 17 0 0 1 0 18'] },
];

export const meetPoints = [
  'Unlimited chat on every plan, including Free',
  'Ideas shaped around your skills, time, budget and city',
  'Every idea it suggests can go straight into your Idea Box',
];

export const sampleChat = [
  { from: 'me', text: "Hi! I'm a nurse in Manchester. I want something of my own, but I only have weekends free.", delay: 0.2 },
  { from: 'indigo', text: 'Love that. Your nursing skills are worth a lot outside the hospital too. Here are three ideas that fit your weekends:', delay: 1.4 },
  { from: 'ideas', items: ['First-aid classes for new parents', 'Weekend health checks at home', 'Wellness workshops for offices'], delay: 2.2 },
  { from: 'me', text: 'The first one! What would it cost to start?', delay: 3.6 },
  { from: 'indigo', text: 'Mostly a training dummy, a room for your first few classes and some flyers. Shall I build you a full estimate in pounds and a step-by-step roadmap?', delay: 5 },
];

export const worldIdeas = [
  { city: 'Lagos', name: 'Home-cooked lunch deliveries', tag: 'Food · Start from home' },
  { city: 'London', name: 'Weekend first-aid classes', tag: 'Health · Weekends only' },
  { city: 'Nairobi', name: 'Solar phone-charging kiosks', tag: 'Energy · Low start-up cost' },
  { city: 'Toronto', name: 'Mobile pet grooming van', tag: 'Pets · Service' },
  { city: 'Mumbai', name: 'Exam prep study pods', tag: 'Education · Online or in person' },
  { city: 'São Paulo', name: 'Pre-loved designer marketplace', tag: 'Fashion · Online' },
  { city: 'Berlin', name: 'Bike repair pop-ups', tag: 'Repair · Weekends' },
  { city: 'Manila', name: 'Virtual assistant agency', tag: 'Services · Remote' },
  { city: 'Accra', name: 'Shea butter skincare line', tag: 'Beauty · Made by hand' },
  { city: 'Dubai', name: 'Corporate wellness days', tag: 'Health · For businesses' },
  { city: 'New York', name: 'Kids coding club', tag: 'Education · After school' },
  { city: 'Kigali', name: 'Urban microgreens farm', tag: 'Farming · Indoors' },
];

export const personas = [
  {
    title: 'Students',
    text: 'Find a business you can run around lectures, and learn real skills while you earn.',
    hint: 'Sounds like you? You want your own income before you graduate.',
    color: '#c3bcf5',
    glow: 'rgba(195, 188, 245, 0.35)',
    icon: ['M22 9l-10 -4l-10 4l10 4l10 -4v6', 'M6 10.6v5.4a6 3 0 0 0 12 0v-5.4'],
  },
  {
    title: 'Side hustlers',
    text: 'Build something on evenings and weekends, sized to the time and money you actually have.',
    hint: 'Sounds like you? You have a job, but you want more.',
    color: '#9fe1cb',
    glow: 'rgba(159, 225, 203, 0.3)',
    icon: ['M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z'],
  },
  {
    title: 'Career changers',
    text: 'Turn the experience you already have into a business of your own, with a plan that feels safe.',
    hint: 'Sounds like you? You are ready for a new chapter.',
    color: '#c3bcf5',
    glow: 'rgba(139, 127, 240, 0.35)',
    icon: ['M7 7l10 0', 'M14 4l3 3l-3 3', 'M17 17l-10 0', 'M10 14l-3 3l3 3'],
  },
  {
    title: 'Small business owners',
    text: 'Test a new product or service before you spend, and plan how to grow what you have.',
    hint: 'Sounds like you? You run a business and want it to grow.',
    color: '#9fe1cb',
    glow: 'rgba(159, 225, 203, 0.3)',
    icon: ['M3 21l18 0', 'M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4', 'M5 21l0 -10.15', 'M19 21l0 -10.15', 'M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4'],
  },
];

export const withoutIndigo = [
  'Endless searching for an idea that fits you',
  'Guessing what it will cost to start',
  'No idea whether anyone will buy',
  'Not sure what to do first, or next',
  'Doing it all alone',
];

export const withIndigo = [
  'Ideas made for your life, in minutes',
  'Real estimates in your own currency',
  'A quick way to test it before you spend',
  'A clear roadmap, one step at a time',
  'Indigo with you at every step',
];