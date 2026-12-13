// Sample idea library used by Indigo until the AI is connected (Step 7).
// tags = words a user might say that should match this idea.

export const ideaLibrary = [
  // Food
  { id: 'meal-prep', title: 'Home meal prep service', sector: 'Food', icon: 'ti-chef-hat', costLevel: 'Low', launch: '2–4 weeks', mode: 'Local', tags: ['cooking', 'food', 'kitchen', 'healthy', 'meals', 'chef', 'nutrition'], summary: 'Cook weekly meal packs for busy professionals and families, delivered or picked up.' },
  { id: 'small-chops', title: 'Small chops & event catering', sector: 'Food', icon: 'ti-tools-kitchen-2', costLevel: 'Medium', launch: '3–6 weeks', mode: 'Local', tags: ['cooking', 'food', 'events', 'party', 'catering', 'baking'], summary: 'Supply finger foods and catering for birthdays, weddings and office events.' },
  { id: 'bakery', title: 'Home bakery & custom cakes', sector: 'Food', icon: 'ti-cake', costLevel: 'Low', launch: '2–4 weeks', mode: 'Local', tags: ['baking', 'cakes', 'food', 'dessert', 'pastry', 'creative'], summary: 'Bake celebration cakes and pastries to order, selling through social media.' },
  { id: 'juice-bar', title: 'Fresh juice & smoothie delivery', sector: 'Food', icon: 'ti-glass-full', costLevel: 'Low', launch: '2–3 weeks', mode: 'Local', tags: ['healthy', 'fitness', 'juice', 'food', 'wellness', 'drinks'], summary: 'Sell cold-pressed juices and smoothies with subscription delivery.' },
  { id: 'spice-brand', title: 'Packaged spice & sauce brand', sector: 'Food', icon: 'ti-pepper', costLevel: 'Medium', launch: '6–10 weeks', mode: 'Hybrid', tags: ['cooking', 'food', 'product', 'retail', 'sauce', 'manufacturing'], summary: 'Bottle a signature sauce or spice blend and sell to shops and online.' },

  // Tech
  { id: 'web-studio', title: 'Website design studio for small businesses', sector: 'Tech', icon: 'ti-device-laptop', costLevel: 'Low', launch: '1–3 weeks', mode: 'Online', tags: ['tech', 'design', 'coding', 'web', 'computers', 'programming', 'websites'], summary: 'Build simple, affordable websites for shops, churches, schools and salons.' },
  { id: 'phone-repair', title: 'Phone & laptop repair service', sector: 'Tech', icon: 'ti-device-mobile-cog', costLevel: 'Medium', launch: '3–6 weeks', mode: 'Local', tags: ['tech', 'repair', 'phones', 'gadgets', 'electronics', 'fixing'], summary: 'Fix screens, batteries and software issues, with pickup and drop-off.' },
  { id: 'saas-tool', title: 'Simple app for a niche industry', sector: 'Tech', icon: 'ti-apps', costLevel: 'Medium', launch: '8–16 weeks', mode: 'Online', tags: ['tech', 'coding', 'software', 'app', 'programming', 'startup'], summary: 'Build a focused tool (bookings, invoices, inventory) for one type of business.' },
  { id: 'it-support', title: 'IT support for small offices', sector: 'Tech', icon: 'ti-server', costLevel: 'Low', launch: '2–4 weeks', mode: 'Local', tags: ['tech', 'computers', 'networks', 'support', 'office'], summary: 'Set up and maintain computers, Wi-Fi and printers on a monthly retainer.' },
  { id: 'tech-tutor', title: 'Coding classes for kids & teens', sector: 'Education', icon: 'ti-code', costLevel: 'Low', launch: '2–4 weeks', mode: 'Hybrid', tags: ['tech', 'coding', 'teaching', 'kids', 'education', 'programming'], summary: 'Run weekend and holiday coding classes, online or in schools.' },

  // Design & creative
  { id: 'brand-design', title: 'Brand & logo design agency', sector: 'Creative', icon: 'ti-palette', costLevel: 'Low', launch: '1–2 weeks', mode: 'Online', tags: ['design', 'art', 'creative', 'branding', 'logo', 'graphics'], summary: 'Create logos, flyers and brand kits for new businesses.' },
  { id: 'photography', title: 'Event & product photography', sector: 'Creative', icon: 'ti-camera', costLevel: 'Medium', launch: '2–4 weeks', mode: 'Local', tags: ['photography', 'camera', 'creative', 'events', 'art', 'pictures'], summary: 'Shoot weddings, events and product photos for online sellers.' },
  { id: 'content-studio', title: 'Social media content studio', sector: 'Creative', icon: 'ti-brand-instagram', costLevel: 'Low', launch: '1–3 weeks', mode: 'Online', tags: ['social media', 'content', 'marketing', 'video', 'creative', 'instagram', 'tiktok'], summary: 'Plan, shoot and post content for brands that have no time for social media.' },
  { id: 'fashion-label', title: 'Ready-to-wear fashion label', sector: 'Fashion', icon: 'ti-shirt', costLevel: 'Medium', launch: '6–12 weeks', mode: 'Hybrid', tags: ['fashion', 'clothes', 'design', 'sewing', 'style', 'tailoring'], summary: 'Design a small collection and sell online and through pop-up shops.' },
  { id: 'interior', title: 'Interior styling for homes & rentals', sector: 'Creative', icon: 'ti-armchair', costLevel: 'Low', launch: '2–4 weeks', mode: 'Local', tags: ['design', 'interior', 'home', 'decor', 'creative', 'real estate'], summary: 'Style apartments and short-let rentals so they look great and book faster.' },

  // Beauty
  { id: 'lash-studio', title: 'Mobile lash & brow studio', sector: 'Beauty', icon: 'ti-eye', costLevel: 'Low', launch: '2–4 weeks', mode: 'Local', tags: ['beauty', 'makeup', 'lashes', 'brows', 'salon'], summary: 'Offer lash extensions and brow shaping at clients’ homes.' },
  { id: 'hair-products', title: 'Natural hair care products', sector: 'Beauty', icon: 'ti-droplet', costLevel: 'Medium', launch: '6–10 weeks', mode: 'Hybrid', tags: ['beauty', 'hair', 'natural', 'skincare', 'product', 'cosmetics'], summary: 'Make and sell oils, butters and creams for natural hair.' },
  { id: 'makeup-artist', title: 'Bridal & event makeup artistry', sector: 'Beauty', icon: 'ti-brush', costLevel: 'Low', launch: '1–3 weeks', mode: 'Local', tags: ['beauty', 'makeup', 'events', 'weddings', 'creative'], summary: 'Book brides and event clients, then grow into training other artists.' },

  // Fitness & wellness
  { id: 'fitness-coach', title: 'Online fitness coaching', sector: 'Wellness', icon: 'ti-barbell', costLevel: 'Low', launch: '1–3 weeks', mode: 'Online', tags: ['fitness', 'gym', 'health', 'exercise', 'coaching', 'wellness', 'sports'], summary: 'Sell workout and nutrition programmes with weekly check-ins.' },
  { id: 'yoga-studio', title: 'Corporate wellness sessions', sector: 'Wellness', icon: 'ti-yoga', costLevel: 'Low', launch: '2–4 weeks', mode: 'Local', tags: ['fitness', 'yoga', 'wellness', 'health', 'mental health', 'corporate'], summary: 'Run yoga, stretching and stress-relief sessions at offices.' },
  { id: 'kids-sports', title: 'Kids sports & holiday camps', sector: 'Wellness', icon: 'ti-ball-football', costLevel: 'Medium', launch: '4–8 weeks', mode: 'Local', tags: ['sports', 'kids', 'fitness', 'football', 'coaching', 'children'], summary: 'Organise after-school and holiday sports camps for children.' },

  // Pets
  { id: 'pet-grooming', title: 'Mobile pet grooming', sector: 'Pets', icon: 'ti-paw', costLevel: 'Medium', launch: '3–6 weeks', mode: 'Local', tags: ['pets', 'dogs', 'cats', 'animals', 'grooming'], summary: 'Groom dogs and cats at the owner’s home with a fully equipped kit.' },
  { id: 'pet-food', title: 'Fresh pet food delivery', sector: 'Pets', icon: 'ti-bone', costLevel: 'Medium', launch: '4–8 weeks', mode: 'Local', tags: ['pets', 'dogs', 'animals', 'food', 'cooking'], summary: 'Prepare healthy pet meals and deliver them on subscription.' },
  { id: 'dog-walking', title: 'Dog walking & pet sitting', sector: 'Pets', icon: 'ti-dog', costLevel: 'Low', launch: '1–2 weeks', mode: 'Local', tags: ['pets', 'dogs', 'animals', 'walking', 'care'], summary: 'Walk dogs and look after pets while owners work or travel.' },

  // Education
  { id: 'exam-prep', title: 'Online exam prep tutoring', sector: 'Education', icon: 'ti-school', costLevel: 'Low', launch: '1–3 weeks', mode: 'Online', tags: ['teaching', 'education', 'tutoring', 'exams', 'students', 'school'], summary: 'Help students prepare for key exams through small online classes.' },
  { id: 'language', title: 'Language lessons for professionals', sector: 'Education', icon: 'ti-language', costLevel: 'Low', launch: '1–3 weeks', mode: 'Online', tags: ['teaching', 'languages', 'french', 'english', 'education', 'travel'], summary: 'Teach practical French, English or local languages to working adults.' },
  { id: 'skills-academy', title: 'Short-course skills academy', sector: 'Education', icon: 'ti-certificate', costLevel: 'Medium', launch: '6–10 weeks', mode: 'Hybrid', tags: ['teaching', 'education', 'skills', 'training', 'courses', 'career'], summary: 'Run weekend courses in practical skills like Excel, design or bookkeeping.' },

  // Services & logistics
  { id: 'cleaning', title: 'Short-let & home cleaning crew', sector: 'Home services', icon: 'ti-spray', costLevel: 'Low', launch: '2–3 weeks', mode: 'Local', tags: ['cleaning', 'home', 'services', 'real estate', 'organising'], summary: 'Clean homes and short-let apartments between guests.' },
  { id: 'courier', title: 'Same-day local courier service', sector: 'Logistics', icon: 'ti-truck-delivery', costLevel: 'High', launch: '6–10 weeks', mode: 'Local', tags: ['logistics', 'delivery', 'driving', 'transport', 'bikes', 'ecommerce'], summary: 'Deliver parcels for online shops within the city the same day.' },
  { id: 'laundry', title: 'Laundry pickup & delivery', sector: 'Home services', icon: 'ti-wash-machine', costLevel: 'Medium', launch: '4–6 weeks', mode: 'Local', tags: ['cleaning', 'laundry', 'services', 'home', 'delivery'], summary: 'Collect, wash, iron and return clothes within 48 hours.' },
  { id: 'event-planning', title: 'Micro-event planning studio', sector: 'Events', icon: 'ti-confetti', costLevel: 'Medium', launch: '3–6 weeks', mode: 'Local', tags: ['events', 'planning', 'weddings', 'party', 'organising', 'decor'], summary: 'Plan intimate weddings, birthdays and corporate dinners end to end.' },
  { id: 'car-detailing', title: 'Mobile car detailing', sector: 'Automotive', icon: 'ti-car', costLevel: 'Medium', launch: '3–6 weeks', mode: 'Local', tags: ['cars', 'automotive', 'cleaning', 'detailing', 'vehicles'], summary: 'Wash and detail cars at offices and homes.' },

  // Finance & business
  { id: 'bookkeeping', title: 'Freelance bookkeeping service', sector: 'Finance', icon: 'ti-calculator', costLevel: 'Low', launch: '1–3 weeks', mode: 'Online', tags: ['finance', 'accounting', 'numbers', 'bookkeeping', 'business', 'money'], summary: 'Keep the books and prepare monthly reports for small businesses.' },
  { id: 'va', title: 'Virtual assistant agency', sector: 'Business services', icon: 'ti-headset', costLevel: 'Low', launch: '1–2 weeks', mode: 'Online', tags: ['admin', 'organising', 'remote', 'business', 'support', 'writing'], summary: 'Handle emails, scheduling and admin for busy founders and executives.' },
  { id: 'copywriting', title: 'Copywriting & content writing', sector: 'Business services', icon: 'ti-writing', costLevel: 'Low', launch: '1–2 weeks', mode: 'Online', tags: ['writing', 'content', 'marketing', 'blogging', 'creative'], summary: 'Write website copy, blogs and newsletters for brands.' },

  // Sustainability & agriculture
  { id: 'refill-store', title: 'Zero-waste refill store', sector: 'Sustainability', icon: 'ti-recycle', costLevel: 'Medium', launch: '6–10 weeks', mode: 'Local', tags: ['sustainability', 'environment', 'eco', 'retail', 'green'], summary: 'Sell household products by refill to cut packaging waste.' },
  { id: 'urban-farm', title: 'Urban vegetable & herb farm', sector: 'Agriculture', icon: 'ti-plant', costLevel: 'Medium', launch: '6–12 weeks', mode: 'Local', tags: ['farming', 'agriculture', 'plants', 'gardening', 'food', 'sustainability'], summary: 'Grow vegetables and herbs in small spaces and sell to restaurants.' },
  { id: 'poultry', title: 'Poultry & egg farm', sector: 'Agriculture', icon: 'ti-egg', costLevel: 'High', launch: '8–16 weeks', mode: 'Local', tags: ['farming', 'agriculture', 'animals', 'poultry', 'food'], summary: 'Raise layers for eggs and sell to homes, shops and hotels.' },
  { id: 'recycling', title: 'Plastic & waste recycling collection', sector: 'Sustainability', icon: 'ti-trash', costLevel: 'Medium', launch: '6–10 weeks', mode: 'Local', tags: ['sustainability', 'environment', 'recycling', 'eco', 'waste'], summary: 'Collect recyclables from homes and offices and sell to processors.' },
];

export const ideaById = (id) => ideaLibrary.find((i) => i.id === id);

export const interestOptions = [
  'Cooking', 'Baking', 'Tech', 'Coding', 'Design', 'Fashion', 'Beauty', 'Fitness', 'Wellness', 'Pets',
  'Teaching', 'Writing', 'Photography', 'Events', 'Cleaning', 'Cars', 'Finance', 'Farming',
  'Sustainability', 'Social media', 'Kids', 'Real estate',
];