/* Animation easing presets */
export const EASE = {
  smooth: 'power3.out',
  smoothIn: 'power3.in',
  smoothInOut: 'power3.inOut',
  luxury: 'power4.out',
  luxuryInOut: 'power4.inOut',
  expo: 'expo.out',
  expoInOut: 'expo.inOut',
  elastic: 'elastic.out(1, 0.5)',
  bounce: 'back.out(1.7)',
  sharp: 'circ.out',
};

/* Animation duration presets (in seconds) */
export const DURATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 1,
  slower: 1.4,
  slowest: 2,
  preloader: 2.5,
};

/* Stagger presets */
export const STAGGER = {
  fast: 0.02,
  normal: 0.04,
  slow: 0.06,
  letters: 0.03,
  cards: 0.1,
  sections: 0.15,
};

/* Breakpoints */
export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
  wide: 1920,
};

/* Design Colors */
export const COLORS = {
  bg: '#070707',
  primary: '#4A001F',
  primaryLight: '#6B0030',
  burgundy: '#2D0013',
  accent: '#8B1A4A',
  white: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.6)',
  textMuted: 'rgba(255, 255, 255, 0.35)',
};

/* Parallax intensity presets */
export const PARALLAX = {
  subtle: 50,
  normal: 100,
  strong: 200,
  extreme: 400,
};

/* Image placeholders — all from Unsplash (free to use) */
export const IMAGES = {
  hero1: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
  hero2: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80',
  hero3: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&q=80',
  hero4: 'https://images.unsplash.com/photo-1620228885847-9eab2a1adddc?w=800&q=80',
  trading1: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80',
  trading2: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=600&q=80',
  trading3: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  trading4: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  analytics1: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  analytics2: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80',
  risk1: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
  global1: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&q=80',
  global2: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
  case1: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
  case2: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=600&q=80',
  case3: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  insight1: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  insight2: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=600&q=80',
  insight3: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=600&q=80',
  testimonial1: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  testimonial2: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
  testimonial3: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
};

/* Lorem ipsum text blocks */
export const LOREM = {
  short: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  medium: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
  long: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
};

/* Check if on mobile */
export const isMobile = () => window.innerWidth <= BREAKPOINTS.tablet;
export const isTablet = () => window.innerWidth <= BREAKPOINTS.laptop && window.innerWidth > BREAKPOINTS.tablet;
