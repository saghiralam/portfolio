/**
 * ──────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Replace the placeholder values below with your own details.
 *  Images go in /public/images, the resume in /public/resume.pdf.
 *  Remember to also update the SEO tags in /index.html.
 * ──────────────────────────────────────────────────────────────
 */
import type {
  Achievement,
  BlogPost,
  Certification,
  Education,
  Experience,
  NavLink,
  OpenSourceContribution,
  Project,
  SkillGroup,
  SocialLink,
  Testimonial,
} from '../types';

export const profile = {
  name: 'Your Name',
  initials: 'YN',
  role: 'Frontend Developer | React, TypeScript',
  valueStatement:
    'I build fast, accessible web apps that turn complex problems into interfaces people enjoy using.',
  location: 'City, Country',
  email: 'you@example.com',
  availability: 'Open to new opportunities',
  photo: '/images/profile.svg',
  resumeUrl: '/resume.pdf',
  bio: [
    'I’m a frontend developer with 4+ years of experience building production web applications with React and TypeScript.',
    'I care about the details that make software feel effortless: clear interfaces, snappy performance and accessibility for everyone.',
    'Most recently I’ve led frontend work on a SaaS analytics platform, where I helped cut page load times in half and shipped a shared design system.',
    'Outside of work I contribute to open source, write about web development and mentor developers who are starting out.',
  ],
  quickFacts: [
    { label: 'Experience', value: '4+ years' },
    { label: 'Projects shipped', value: '20+' },
    { label: 'Based in', value: 'City, Country' },
  ],
};

/** Links shown in the navbar, in order. `id` must match a section id. */
export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const socials: SocialLink[] = [
  {
    platform: 'email',
    label: 'Email',
    href: `mailto:${profile.email}`,
    handle: profile.email,
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/your-handle',
    handle: 'linkedin.com/in/your-handle',
  },
  {
    platform: 'github',
    label: 'GitHub',
    href: 'https://github.com/your-handle',
    handle: 'github.com/your-handle',
  },
  {
    platform: 'twitter',
    label: 'X (Twitter)',
    href: 'https://x.com/your-handle',
    handle: '@your-handle',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux Toolkit', 'HTML & CSS', 'Accessibility'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'GraphQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Mobile',
    skills: ['React Native', 'Expo', 'Responsive design', 'PWAs'],
  },
  {
    category: 'Tools',
    skills: ['Git & GitHub', 'Vite', 'Jest', 'Testing Library', 'Playwright', 'Figma', 'Docker', 'CI/CD'],
  },
];

export const projects: Project[] = [
  {
    name: 'Pulse Analytics',
    description: 'Real-time dashboard that visualises product metrics for 10k+ daily users.',
    image: '/images/project-1.svg',
    imageAlt: 'Screenshot of the Pulse Analytics dashboard showing charts and KPI cards',
    tags: ['React', 'TypeScript', 'Recharts', 'Node.js'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/pulse-analytics',
  },
  {
    name: 'ShopLite',
    description: 'Headless e-commerce storefront with cart, checkout and Stripe payments.',
    image: '/images/project-2.svg',
    imageAlt: 'Screenshot of the ShopLite storefront product grid',
    tags: ['Next.js', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/shoplite',
  },
  {
    name: 'TaskFlow',
    description: 'Collaborative kanban board with drag-and-drop and live multi-user sync.',
    image: '/images/project-3.svg',
    imageAlt: 'Screenshot of the TaskFlow kanban board with three columns of cards',
    tags: ['React', 'Redux Toolkit', 'Socket.io', 'Express'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/taskflow',
  },
  {
    name: 'FitTrack Mobile',
    description: 'Cross-platform workout tracker with offline support and progress charts.',
    image: '/images/project-4.svg',
    imageAlt: 'Screenshot of the FitTrack mobile app on a phone screen',
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-handle/fittrack',
  },
];

export const experience: Experience[] = [
  {
    company: 'Acme Corp',
    companyUrl: 'https://example.com',
    role: 'Senior Frontend Developer',
    start: '2023-03',
    end: 'present',
    location: 'Remote',
    achievements: [
      'Led migration of a 120k-line codebase from JavaScript to TypeScript, reducing production bugs by 35%.',
      'Cut median page load time from 3.8s to 1.6s through code splitting and image optimisation.',
      'Built a shared component library adopted by 4 product teams, speeding up feature delivery by ~25%.',
    ],
  },
  {
    company: 'Startup Labs',
    companyUrl: 'https://example.com',
    role: 'Frontend Developer',
    start: '2021-06',
    end: '2023-02',
    location: 'City, Country',
    achievements: [
      'Shipped the customer onboarding flow that raised activation rate from 41% to 58%.',
      'Introduced automated testing (Jest + Testing Library), taking coverage from 12% to 70%.',
      'Mentored 3 junior developers through code reviews and pair programming.',
    ],
  },
  {
    company: 'Digital Agency',
    role: 'Junior Web Developer',
    start: '2020-01',
    end: '2021-05',
    location: 'City, Country',
    achievements: [
      'Delivered 15+ responsive client websites on time and within budget.',
      'Improved Lighthouse accessibility scores to 95+ across all client projects.',
    ],
  },
];

export const education: Education[] = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'University Name',
    start: '2016',
    end: '2020',
    note: 'Graduated with honours',
  },
];

export const certifications: Certification[] = [
  { name: 'Meta Front-End Developer', issuer: 'Coursera', year: '2023', url: 'https://example.com' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2022', url: 'https://example.com' },
  { name: 'Web Accessibility (WAS)', issuer: 'IAAP', year: '2022' },
];

/* ─── Optional sections: set any of these to [] to hide that section. ─── */

export const achievements: Achievement[] = [
  { title: 'Hackathon winner', description: '1st place at City Hackathon 2023 out of 80 teams.' },
  { title: 'Conference speaker', description: 'Spoke on “Accessible React patterns” at ReactConf Local 2024.' },
  { title: '1k+ GitHub stars', description: 'Across open source tools I maintain.' },
];

export const openSource: OpenSourceContribution[] = [
  {
    repo: 'facebook/react',
    url: 'https://github.com/facebook/react',
    description: 'Fixed a documentation bug in the hooks API reference.',
  },
  {
    repo: 'your-handle/use-a11y-hooks',
    url: 'https://github.com/your-handle/use-a11y-hooks',
    description: 'Maintainer of a small library of accessible React hooks (focus trap, roving tabindex).',
  },
  {
    repo: 'tailwindlabs/headlessui',
    url: 'https://github.com/tailwindlabs/headlessui',
    description: 'Improved keyboard navigation in the Listbox component.',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: 'One of the most reliable engineers I’ve worked with. Ships quickly without ever cutting corners on quality.',
    name: 'Jane Doe',
    title: 'Engineering Manager, Acme Corp',
  },
  {
    quote: 'Has a rare eye for both design and code. Our design system wouldn’t exist without them.',
    name: 'John Smith',
    title: 'Lead Designer, Startup Labs',
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: 'Building accessible modals in React',
    excerpt: 'Focus traps, ARIA attributes and the small details that make dialogs usable for everyone.',
    date: '2026-09-12',
    url: 'https://example.com/blog/accessible-modals',
    readingTime: '6 min read',
  },
  {
    title: 'How we halved our bundle size',
    excerpt: 'A practical walkthrough of code splitting, tree shaking and dependency audits.',
    date: '2026-06-03',
    url: 'https://example.com/blog/bundle-size',
    readingTime: '8 min read',
  },
  {
    title: 'TypeScript patterns I use every day',
    excerpt: 'Discriminated unions, satisfies and other features that make code safer.',
    date: '2026-02-20',
    url: 'https://example.com/blog/typescript-patterns',
    readingTime: '5 min read',
  },
];

/**
 * Contact form: paste a Formspree (or similar) endpoint here to receive
 * messages by POST, e.g. 'https://formspree.io/f/abcdwxyz'.
 * Leave empty to fall back to opening the visitor's email app.
 */
export const contactFormEndpoint = '';
