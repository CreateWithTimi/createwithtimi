import { publishedMotionProjects } from './motion.js';

export const siteNavigation = [
  {
    label: 'Motion Lab',
    href: '/motion',
    kind: 'route',
  },
  {
    label: 'Work',
    href: '/#work',
    sectionId: 'work',
    kind: 'section',
  },
  {
    label: 'Process',
    href: '/#how-we-work',
    sectionId: 'how-we-work',
    kind: 'section',
  },
  {
    label: 'Start a Project',
    href: '/start-a-project',
    kind: 'route',
  },
];

export const siteSocialLinks = [
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@Createwithtimi',
    ariaLabel: 'CreateWithTimi on YouTube (opens in a new tab)',
  },
  {
    label: 'X',
    href: 'https://x.com/createwithtimi',
    ariaLabel: 'CreateWithTimi on X (opens in a new tab)',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/daramola-oluwatimilehin-b3992927b/',
    ariaLabel: 'Daramola Oluwatimilehin on LinkedIn (opens in a new tab)',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/createwithtimi_studio/',
    ariaLabel: 'CreateWithTimi Studio on Instagram (opens in a new tab)',
  },
];

const normalizeSiteUrl = (value) => {
  if (!value) {
    return '';
  }

  const trimmedValue = value.trim().replace(/\/+$/, '');

  if (/^https?:\/\//i.test(trimmedValue)) {
    return trimmedValue;
  }

  return `https://${trimmedValue}`;
};

const socialImagePath = '/cwt-social-preview.png';
const siteUrl = normalizeSiteUrl(import.meta.env?.VITE_SITE_URL);

export const publicRoutes = [
  '/',
  '/work/rangers-legends',
  '/work/omniretail',
  '/start-a-project',
  '/motion',
  ...publishedMotionProjects.map((project) => `/motion/${project.slug}`),
];

export const getAbsoluteUrl = (path = '/') => {
  if (!siteUrl) {
    return '';
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}${normalizedPath}`;
};

export const siteMeta = {
  name: 'CreateWithTimi',
  title: 'CreateWithTimi — Rive Animator, Motion Designer & Creative Technologist',
  description:
    'CreateWithTimi is Timi’s creative-technology studio and interactive motion practice: Rive State Machines, View Models, character animation, React integration, and Story Worlds.',
  socialImagePath,
  socialImageAlt:
    'CreateWithTimi social preview artwork representing Timi’s interactive motion and creative-technology studio.',
  siteUrl,
};

export const routeMetadata = {
  '/motion': {
    title: 'Motion Lab — Rive & Interactive Motion | CreateWithTimi',
    description:
      'Interactive motion lab by Timi, founder of CreateWithTimi. Explore live Rive experiments, State Machines, View Models, tutorials, and product motion architecture.',
    robots: 'index, follow',
  },
  ...Object.fromEntries(
    publishedMotionProjects.map((project) => [
      `/motion/${project.slug}`,
      {
        title: `${project.title} — CreateWithTimi`,
        description: project.description,
        robots: 'index, follow',
      },
    ]),
  ),
  '/': {
    title: siteMeta.title,
    description: siteMeta.description,
    robots: 'index, follow',
  },
  '/work/rangers-legends': {
    title: 'Rangers Legends Case Study — CreateWithTimi',
    description:
      'A creative study showing how CreateWithTimi developed a Rangers Legends direction introduced by NZAPI into a connected storytelling, digital and physical experience system.',
    robots: 'index, follow',
  },
  '/work/omniretail': {
    title: 'OmniRetail — The World Behind the Shelf | CWT Creative Study 002',
    description:
      'CreateWithTimi Studio explores the human world behind OmniRetail’s commerce network — and how an invisible system of people, products and movement could become a connected storytelling world.',
    robots: 'index, follow',
  },
  '/start-a-project': {
    title: 'Start a Project — CreateWithTimi',
    description:
      'Start a focused motion or studio project inquiry with CreateWithTimi — Rive animation, interactive product interfaces, character animation, or Story Worlds.',
    robots: 'index, follow',
  },
};
