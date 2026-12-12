export const profile = {
  name: 'Tameem Opadijo',
  alias: 'Agba Dev',
  role: 'Software Engineer',
  email: 'opadijoadeleke2@gmail.com',
  // International format, digits only — used for WhatsApp links
  whatsapp: '2347085338022',
  phoneDisplay: '+234 708 533 8022',
  location: 'Lagos, Nigeria',
  // Shown in the About section. Add a url (e.g. 'https://teqvara.com') to make the name a link.
  venture: { name: 'Teqvara', role: 'Co-founder, Co-CEO and CTO', url: '' },
  tagline:
    "I build full-stack products — from the interface people touch to the APIs, data and AI underneath.",
  bio: "I'm a software engineer based in Lagos, Nigeria, working across the whole stack: React and Next.js on the front, Node.js and Express behind it, MongoDB and PostgreSQL underneath, and AI wired into the places it actually helps. I care about the 200ms between a click and a response as much as the architecture that makes it possible — and I build every layer with the same question in mind: does this feel like it was made by someone who noticed the details?",
};

// Edit these directly to change the numbers shown in the About section stats.
export const aboutStats = {
  roles: 4,
  projects: 10,
  tools: 12,
};

export const experience = [
  {
    role: 'Co-founder, Co-CEO and CTO',
    company: 'Teqvara — Software Engineer',
    period: 'Present',
    summary:
      'Software engineer and co-founder of Teqvara, a tech education and solutions company. I lead the technology and built the platform end to end.',
    responsibilities: [
      'Lead technology and engineering for the company as CTO.',
      'Built the Teqvara platform end to end, from the interface to the backend.',
      'Share responsibility for company direction and operations as Co-CEO.',
    ],
    achievements: [
      'Launched teqvara.com with learning paths, mentor-led cohorts, self-paced courses, projects and community.',
    ],
    // Add the tools you use at Teqvara here and they appear as pills
    technologies: [],
    metrics: [],
  },
  {
    role: 'Frontend Developer',
    company: 'Marusoft Technology Limited',
    period: 'Jan 2025 – 2026',
    summary:
      'Building and maintaining production React interfaces, owning component architecture and performance across the frontend surface.',
    responsibilities: [
      'Own component architecture for the core product surface, from primitives to page composition.',
      'Partner directly with design to turn Figma files into responsive, animated React interfaces.',
      'Review pull requests and set conventions for CSS Modules, hooks, and state management.',
    ],
    achievements: [
      'Cut initial bundle size through route-level code splitting and dynamic imports.',
      'Introduced a shared component library, reducing duplicate UI code across features.',
    ],
    technologies: ['React', 'Vite', 'CSS Modules', 'React Router', 'Git'],
    metrics: [
      { label: 'Bundle size reduced', value: '~30%' },
      { label: 'Components shared', value: '20+' },
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Codveda Technology',
    period: '2026 · Internship',
    summary:
      'Shipped seven client-facing projects spanning Lighthouse-optimized landing pages, GSAP-driven motion, and React applications.',
    responsibilities: [
      'Built seven independent frontend projects under the ByteForge internship hub.',
      'Implemented scroll-triggered GSAP animations and Lighthouse-focused performance passes.',
      'Worked across vanilla JS, React, and Tailwind depending on project requirements.',
    ],
    achievements: [
      'Reached 100/100 Lighthouse performance scores on multiple landing pages.',
      'Delivered every project inside internship deadlines with no scope cuts.',
    ],
    technologies: ['JavaScript', 'React', 'GSAP', 'Tailwind CSS'],
    metrics: [
      { label: 'Projects shipped', value: '7' },
      { label: 'Lighthouse score', value: '100' },
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Trueminds Innovation Limited',
    period: '2025 · Internship',
    summary:
      'Worked across UI implementation and responsive layout systems for client products, from first component to shipped page.',
    responsibilities: [
      'Translated static designs into responsive, mobile-first layouts.',
      'Built reusable UI patterns — drawers, nav systems, and card grids — for client products.',
      'Fixed cross-browser and cross-device layout issues ahead of client delivery.',
    ],
    achievements: [
      'Delivered a fully responsive client dashboard from a single desktop-only design file.',
      'Established a mobile-first workflow later reused across personal projects.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    metrics: [
      { label: 'Breakpoints supported', value: '4' },
    ],
  },
];

// Grouped by layer. Add or remove tools freely — the Skills section renders whatever is here.
export const skillCategories = [
  {
    category: 'Frontend',
    note: 'Interfaces, motion and the details people feel.',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'CSS Modules', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    category: 'Backend',
    note: 'APIs, auth and the logic behind the screen.',
    skills: ['Node.js', 'Express', 'REST APIs', 'Authentication'],
  },
  {
    category: 'Databases',
    note: 'Data modelled to stay fast as it grows.',
    skills: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'AI',
    note: 'Language models built into real product flows.',
    skills: ['LLM API integration', 'AI-powered features', 'Prompt design'],
  },
  {
    category: 'Tooling',
    note: 'How the work gets built, tested and shipped.',
    skills: ['Git / GitHub', 'Vite', 'Vercel'],
  },
];

export const projects = [
  {
    id: 'teqvara',
    name: 'Teqvara',
    year: '',
    tag: 'Tech education · Platform',
    role: 'Co-founder, Co-CEO and CTO',
    description:
      'A tech education and solutions company I co-founded, helping people learn practical tech skills, build real products and grow their careers. I lead the technology and built the platform end to end.',
    stack: [],
    privateCode: true,
    liveDemo: 'https://teqvara.com',
    approach:
      'As co-founder and CTO I lead the technology at Teqvara and built the platform end to end — from the public site to the learning and community experience behind it.',
    features: [
      'Learning paths with mentor-led cohorts and self-paced courses',
      'Real projects and a community space for learners to build together',
      'Events, resources and company pages in one platform',
      'Accounts with log-in, plus a light and dark theme',
    ],
  },
  {
    id: 'holardhr',
    name: 'HOLARD HR',
    year: '',
    tag: 'Manpower & HR · Business site',
    description:
      'The website for HOLARD Consulting, a Dubai-based manpower and HR company operating in the UAE since 2020 — supplying vetted workers for warehousing, logistics, facilities management, construction, hospitality and retail.',
    stack: [],
    privateCode: true,
    liveDemo: 'https://holardhr.com',
    problem:
      'HOLARD serves two audiences at once: businesses that need vetted workers fast, and candidates looking for work in the UAE. The site has to win employer trust quickly while giving job seekers a clear path in.',
    features: [
      'Separate paths for employers (Hire Talent) and job seekers (Find a Job)',
      'Industry and service pages for warehousing, logistics, facilities, construction, hospitality and retail',
      'Clear proof points: deployment within 48 hours, 24/7 support and worker replacement within 48 hours',
      'ISO 9001, ISO 14001 and ISO 45001 certifications, client and testimonial sections',
      'Portals and log-in for ongoing clients and candidates',
    ],
  },
  {
    id: 'finflow',
    name: 'FinFlow',
    year: '2026',
    tag: 'Fintech · Dashboard',
    description:
      'An AI-assisted personal finance platform — spending tracking, budgets, and cash-flow visualization through intuitive, data-dense dashboards.',
    stack: ['React', 'Vite', 'Recharts', 'CSS Modules'],
    github: 'https://github.com/Tameem-dev/Finflow',
    liveDemo: 'https://finflow-two-rho.vercel.app/',
    problem:
      'Most personal finance apps either dump raw numbers on a page or hide meaningful patterns behind too much chrome. The goal was a dashboard dense enough for a power user, but legible enough to open once a day without dread.',
    approach:
      'Built around a single source-of-truth transaction model, with every chart, budget bar, and cash-flow projection deriving from the same normalized dataset — no duplicated calculations scattered across components.',
    architecture: [
      'Feature-based folder structure: /transactions, /budgets, /insights, each owning its own components and hooks.',
      'Recharts wrapped in a thin custom layer so every chart shares one color/typography system instead of ad-hoc styling per chart.',
      'Derived state (totals, trends, projections) computed with memoized selectors rather than recalculated on every render.',
    ],
    features: [
      'Category-based budget tracking with over/under visual states',
      'Cash-flow projection chart based on recurring transaction patterns',
      'Custom date-range comparison (this month vs. last month)',
    ],
    challenges: [
      {
        challenge: 'Charts re-rendering on every keystroke while filtering transactions.',
        solution: 'Debounced the filter input and memoized chart data with useMemo, cutting redundant renders significantly.',
      },
      {
        challenge: 'Budget bars needed to feel alive without being distracting on a finance app.',
        solution: 'Limited motion to a single width transition on data change — no bounce, no overshoot, matching the seriousness of the subject matter.',
      },
    ],
    metrics: [
      { label: 'Lighthouse performance', value: '—', placeholder: true },
      { label: 'Components', value: '—', placeholder: true },
    ],
    futureImprovements: [
      'Real bank-sync integration (currently manual/CSV entry)',
      'Multi-currency support for cross-border tracking',
    ],
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    year: '2026',
    tag: 'Luxury E-commerce',
    description:
      'A premium fashion and lifestyle storefront — dark glassmorphism, a Three.js particle hero, and a naira-priced catalogue across twelve pages.',
    stack: ['React', 'Three.js', 'Framer Motion', 'CSS Modules'],
    github: 'https://github.com/Tameem-dev/Nocturne',
    liveDemo: 'https://nocturne-kohl.vercel.app/',
    problem:
      'Luxury e-commerce lives or dies on restraint — most attempts at "premium" online stores overcorrect into gaudy gradients and motion for its own sake. The brief was: understated, dark, expensive-feeling, without leaning on any single visual cliché.',
    approach:
      'Every page shares one glass-panel surface system and one accent color used sparingly. The Three.js hero exists to set tone in the first three seconds, then gets out of the way — it never competes with product photography.',
    architecture: [
      'Twelve pages built on a shared PageShell layout with consistent header/footer, so new categories are just new content, not new layout code.',
      'Custom cursor and hover states isolated into their own provider so product pages stay clean of interaction logic.',
      'Product data structured to support naira pricing with locale-aware formatting from day one, not retrofitted.',
    ],
    features: [
      'Three.js particle field hero with mouse-reactive depth',
      'Custom cursor with blend-mode hover states over product imagery',
      'Twelve-page catalogue: home, category, product detail, cart, checkout, and more',
    ],
    challenges: [
      {
        challenge: 'Three.js scene tanking performance on lower-end mobile devices.',
        solution: 'Capped particle count based on device pixel ratio and disabled the 3D scene entirely under prefers-reduced-motion and small viewports, falling back to a static gradient.',
      },
      {
        challenge: 'Glassmorphism panels losing legibility over busy product photos.',
        solution: 'Added a subtle scrim gradient behind every glass panel so blur alone never has to carry contrast.',
      },
    ],
    metrics: [
      { label: 'Pages shipped', value: '12' },
      { label: 'Lighthouse performance', value: '—', placeholder: true },
    ],
    futureImprovements: [
      'Wishlist and saved-for-later persistence',
      'Real payment gateway integration',
    ],
  },
  {
    id: 'devbridge',
    name: 'DevBridge',
    year: '2026',
    tag: 'Developer Platform',
    description:
      'A developer portfolio and job marketplace with real-time sync, auth guards, live chart data, and a localStorage-persisted onboarding passport.',
    stack: ['React', 'GSAP', 'Lenis', 'BroadcastChannel'],
    github: 'https://github.com/Tameem-dev/DevBridge',
    liveDemo: 'https://dev-bridge-weld.vercel.app/',
    problem:
      'Developer marketplaces usually treat onboarding as a form to fill and forget. The goal was to make onboarding itself feel like a product — a "passport" that persists, so a developer\u2019s profile feels earned rather than typed once and ignored.',
    approach:
      'Modeled the onboarding flow as a state machine persisted to localStorage at every step, so a developer can leave mid-flow and return exactly where they left off — no lost progress, no re-typing.',
    architecture: [
      'Auth guards implemented as route wrappers rather than scattered conditional renders, keeping protected-route logic in one place.',
      'BroadcastChannel used to sync admin-panel state changes live across open tabs without a backend push layer.',
      'Chart data (activity, applications) rendered through a shared chart wrapper matching the dashboard\'s design tokens.',
    ],
    features: [
      '"Create Your Passport" multi-step onboarding with persisted progress',
      'Admin panel with real-time sync across tabs via BroadcastChannel',
      'Auth-guarded routes for recruiter vs. developer views',
    ],
    challenges: [
      {
        challenge: 'Multi-step onboarding state getting out of sync with localStorage on rapid navigation.',
        solution: 'Centralized all onboarding state in one reducer with a single persistence side-effect, instead of writing to localStorage from each step component.',
      },
    ],
    metrics: [
      { label: 'Onboarding steps', value: '—', placeholder: true },
    ],
    futureImprovements: [
      'Replace BroadcastChannel sync with a real backend once the platform needs cross-device sync',
      'Recruiter-side applicant filtering and search',
    ],
  },
  {
    id: 'foodbridge',
    name: 'FoodBridge',
    year: '2026',
    tag: 'Social Impact',
    description:
      'A Lagos food-rescue platform connecting surplus food to people who need it — role-specific dashboards, live sync, and a passcode-gated admin area.',
    stack: ['React', 'CSS Modules', 'localStorage', 'BroadcastChannel'],
    github: 'https://github.com/Tameem-dev/FoodBridge',
    liveDemo: 'https://food-bridge-snowy.vercel.app/',
    problem:
      'Food rescue only works if donors, recipients, and coordinators can all see the same real-time picture — a surplus post that no one sees in time is just wasted food. The interface had to make urgency visible without becoming alarming.',
    approach:
      'Built three role-specific dashboards (donor, recipient, admin) on top of one shared data layer, so a status change from any role reflects everywhere instantly via BroadcastChannel — no manual refresh.',
    architecture: [
      'Role-based routing decides dashboard shell at the top level; role-specific components stay dumb and reusable.',
      'Passcode-gated admin area kept entirely separate from the public routes, with its own guard and no shared state leakage.',
      'Listings modeled with an explicit status lifecycle (posted → claimed → collected) rather than boolean flags, so the UI always reflects a real state.',
    ],
    features: [
      'Donor, recipient, and admin dashboards with distinct permissions',
      'Live cross-tab sync for listing status via BroadcastChannel',
      'Hidden passcode-gated admin area for moderation',
    ],
    challenges: [
      {
        challenge: 'Conveying urgency (food expiring soon) without the UI feeling anxiety-inducing.',
        solution: 'Used a calm color-coded time indicator instead of red alerts or countdown timers — informative, not stressful.',
      },
    ],
    metrics: [
      { label: 'User roles', value: '3' },
    ],
    futureImprovements: [
      'Geolocation-based matching between donors and nearby recipients',
      'SMS notifications for low-connectivity users',
    ],
  },
  {
    id: 'chucks-kitchen',
    name: "Chuck's Kitchen",
    year: '2025',
    tag: 'Food Ordering',
    description:
      'Order authentic Nigerian cuisine — dish customization, real-time pricing, and instant promo discounts across a full ordering flow.',
    stack: ['JavaScript', 'SweetAlert2', 'sessionStorage'],
    github: 'https://github.com/Tameem-dev/Ckucks-Kitchen',
    liveDemo: 'https://ckucks-kitchen.vercel.app/',
    problem:
      'Nigerian food ordering apps rarely account for real menu complexity — allergens, portion customization, delivery vs. pickup logic. The brief was to handle that complexity in vanilla JS without it turning into unmanageable spaghetti code.',
    approach:
      'Treated the cart as a single source of truth object persisted to sessionStorage, with every UI update (price, allergen warnings, delivery fee) derived from re-reading that object rather than tracked independently.',
    architecture: [
      'Menu data separated from render logic — dishes, categories, and allergen tags live in one data module.',
      'Delivery/pickup toggle recalculates total price and estimated time from the same pricing function used everywhere else in the app.',
    ],
    features: [
      'Dish customization with live price updates',
      'Allergen panel per dish',
      'Delivery vs. pickup logic with dynamic pricing',
    ],
    challenges: [
      {
        challenge: 'A persistent hero background image bug across different viewport sizes.',
        solution: 'Traced it to a background-attachment: fixed conflict on mobile Safari and replaced it with a background-position-based approach that behaves consistently across browsers.',
      },
    ],
    metrics: [
      { label: 'Menu categories', value: '—', placeholder: true },
    ],
    futureImprovements: [
      'Migrate cart state from sessionStorage to a proper backend for real orders',
      'Add order tracking status',
    ],
  },
  {
    id: 'estatein',
    name: 'Estatein',
    year: '2025',
    tag: 'Real Estate',
    description:
      'A real estate discovery app spanning listings, property detail, services, and contact — refined across multiple iterative passes.',
    stack: ['React', 'CSS Modules', 'Vite'],
    github: 'https://github.com/Tameem-dev/Estatien',
    liveDemo: 'https://estatien-gold.vercel.app/',
    problem:
      'Property listing sites tend to bury the property itself under filters and chrome. The goal was a browsing experience where the listing photography and details stay the hero across every page, not just the landing page.',
    approach:
      'Standardized a property-card and property-detail layout early, then iterated on it across several passes as real bugs surfaced — sticky positioning, overflow, and hook-order issues — rather than rebuilding pages from scratch each time.',
    architecture: [
      'Shared PropertyCard component reused across search results, favorites, and related-listings sections.',
      'Property detail page composed from independent sections (gallery, overview, amenities, contact) so any one section can be redesigned without touching the rest.',
    ],
    features: [
      'Property listing and detail pages with a consistent card system',
      'Services and About pages sharing the same layout primitives',
      'Contact flow tied directly from any property listing',
    ],
    challenges: [
      {
        challenge: 'A recurring sticky-positioning bug on the property detail sidebar.',
        solution: 'Root cause was a parent element with overflow: hidden breaking the sticky context — removed the unnecessary overflow rule and scoped clipping to a more specific child instead.',
      },
      {
        challenge: 'React hook order violations after conditionally rendering sections.',
        solution: 'Moved all hooks above any conditional returns and gated only the JSX output, not the hook calls themselves.',
      },
    ],
    metrics: [
      { label: 'Pages refined', value: '5' },
    ],
    futureImprovements: [
      'Map-based property search',
      'Saved search alerts',
    ],
  },
];

export const stack = [
  'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'MongoDB',
  'PostgreSQL', 'Tailwind CSS', 'AI integration', 'JavaScript', 'GSAP', 'Git',
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Tameem-dev' },
  { label: 'WhatsApp', href: 'https://wa.me/2347085338022' },
  { label: 'Email', href: 'mailto:opadijoadeleke2@gmail.com' },
];

export const nav = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'work', label: 'Work', index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

export const pages = [
  { path: '/blog', label: 'Blog' },
  { path: '/playground', label: 'Playground' },
  { path: '/github', label: 'GitHub' },
];

export const githubUsername = 'Tameem-dev';

export const blogPosts = [
  {
    slug: 'css-modules-over-tailwind',
    title: 'CSS Modules vs. utility-first CSS: a maintainability trade-off',
    category: 'Frontend architecture',
    date: '2026-04-02',
    excerpt:
      'Utility classes optimise for writing speed; scoped stylesheets optimise for reading and review. When the second matters more, and how I decide.',
    body: [
      'Utility-first CSS frameworks such as Tailwind are excellent for prototyping: the feedback loop is short and the vocabulary is shared across a team. The cost appears later, once a component carries real state — hover, focus, disabled, loading, error, dark mode and reduced motion. At that point the class list becomes the densest part of the component, and the visual logic is harder to review than the JSX around it.',
      'CSS Modules keep that logic in a stylesheet scoped to the component, with real selectors and an explicit cascade. A rule can be read and reviewed in isolation, diffs stay small, and the design intent survives six months of changes. The trade-off is one more file per component, which I consider cheap for long-lived interfaces.',
      'The strongest case for utility-first CSS is consistency across many contributors. My rule of thumb: large teams with a stable design system benefit from a shared utility vocabulary; products where the visual language is a differentiator benefit from owning the cascade directly. I use both, and choose per project.',
    ],
  },
  {
    slug: 'broadcastchannel-realtime-without-backend',
    title: 'Prototyping real-time features with the BroadcastChannel API',
    category: 'Systems design',
    date: '2026-03-14',
    excerpt:
      'How FoodBridge and DevBridge simulate live updates across tabs with one event channel — and where this approach stops being appropriate.',
    body: [
      'Several projects needed to demonstrate live behaviour — dashboards that react when another session changes data — before a backend existed. The BroadcastChannel API is a good fit for that stage: any tab on the same origin can publish a message and every other tab on that origin receives it immediately.',
      'The design is a single LiveDataContext that owns one BroadcastChannel, exposes a publish function and subscribes once on mount. Every feature — status changes, moderation actions, notifications — publishes through that channel instead of maintaining its own event system, which keeps the event contract in one place and makes the later move to a server transport a contained change.',
      'The limitation is explicit: this works only across tabs in the same browser and origin. It is a prototyping and architecture technique, not a replacement for WebSockets or server-sent events in production, and each case study that uses it says so.',
    ],
  },
  {
    slug: 'sticky-position-overflow-bug',
    title: 'Debugging a position: sticky failure caused by an ancestor’s overflow',
    category: 'Debugging',
    date: '2026-02-08',
    excerpt:
      'A sidebar that refused to stick, a root cause three levels up the DOM, and the checklist I now use for layout bugs.',
    body: [
      'On Estatein, a property-detail sidebar was meant to stay pinned while the main content scrolled. It behaved as if it were statically positioned regardless of changes to the sticky element itself.',
      'The root cause was an ancestor three levels up with overflow: hidden, added earlier to clip a decorative background shape. Any ancestor with an overflow value other than visible changes the scrolling container that sticky positioning is resolved against, and the browser gives no warning.',
      'The fix was to remove the overflow rule from that ancestor and move the clipping to the decorative element alone. The broader lesson: when a CSS property appears to do nothing, inspect the containing context — ancestors, stacking contexts and scroll containers — before changing the element itself.',
    ],
  },
];

export const services = [
  {
    title: 'Full-stack products',
    text: 'From database schema to the last pixel: Next.js or React on the front, Node.js and Express behind it.',
  },
  {
    title: 'APIs and backends',
    text: 'REST APIs, authentication and data models in MongoDB or PostgreSQL, built to stay fast as usage grows.',
  },
  {
    title: 'AI integration',
    text: 'Language-model features wired into real product flows — search, assistants, summaries and automation that actually help users.',
  },
  {
    title: 'Interfaces and motion',
    text: 'React and TypeScript front ends with motion that guides, not decorates — and respects reduced-motion settings.',
  },
  {
    title: 'Performance and consulting',
    text: 'Bundle audits, query and render fixes, code review and architecture calls for teams that need a second pair of eyes.',
  },
];

// Real testimonials aren't collected yet — these are placeholders so the section
// has the right shape. Swap in real quotes (with permission) before shipping.
export const testimonials = [
  {
    quote: 'Placeholder — add a real quote from a client or teammate here.',
    name: 'Add name',
    title: 'Add role / company',
    placeholder: true,
  },
  {
    quote: 'Placeholder — add a real quote from a client or teammate here.',
    name: 'Add name',
    title: 'Add role / company',
    placeholder: true,
  },
  {
    quote: 'Placeholder — add a real quote from a client or teammate here.',
    name: 'Add name',
    title: 'Add role / company',
    placeholder: true,
  },
];

// Edit these numbers directly — plain text/numbers, no code logic to worry about.
export const achievements = [
  { label: 'Shipped projects', value: 10 },
  { label: 'Roles & internships', value: 3 },
  { label: 'Core tools', value: 12 },
  { label: 'Case studies written', value: 10 },
];
