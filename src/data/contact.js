import { PROFILE } from './profile';

export const CONTACT_DATA = {
  eyebrow: '(05 — GET IN TOUCH)',
  availability: 'Available for select projects',
  headline: "Let's create something meaningful.",
  email: PROFILE.email,
  mailto: PROFILE.mailto,
  cta: {
    label: 'Get in Touch',
    href: PROFILE.mailto,
  },
  socials: PROFILE.socials,
  illustration: {
    src: '/assets/contact-character.webp',
    alt: 'Cartoon character sitting with a laptop and paper plane speech bubble',
  },
  outro: {
    triggerLabel: 'Close the curtain',
    skipLabel: 'Skip Animation',
    eyebrow: 'THE FINAL ACT',
    heading: 'Thanks for visiting.',
    subtitle: 'Until next time.',
    homeLabel: 'Back to Home ↗',
    reopenLabel: 'Reopen Curtain',
    topLabel: 'Back to Top',
    startImage: '/assets/outro-start.webp',
    video: '/assets/outro-opt.mp4',
    endImage: '/assets/outro-end.webp',
  },
  copyright: '© 2026 Amarnath. All rights reserved.',
};
