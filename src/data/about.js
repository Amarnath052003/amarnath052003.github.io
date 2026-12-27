import { PROFILE } from './profile';

// Replace placeholder biography and illustration path with your own content.

export const ABOUT_DATA = {
  eyebrow: 'THE HUMAN BEHIND THE PIXELS',
  heading: 'A curious mind. A creative heart.',
  paragraphs: [
    "I'm Amarnath, a UI/UX designer who enjoys turning complex problems into simple, meaningful digital experiences.",
    "For me, design is more than making things look good. It's about understanding people, asking the right questions and making everyday interactions feel a little easier.",
    'I enjoy exploring new ideas, experimenting with technology and constantly learning. Every project is an opportunity to challenge myself and grow as a designer.',
  ],
  resume: {
    label: 'Download Résumé',
    href: PROFILE.resume.path,
  },
  illustration: {
    src: '/assets/about-character.webp',
    alt: 'Cartoon character working at a desk with a laptop',
    placeholderTitle: 'Character Illustration Placeholder',
    placeholderCaption: 'Reserved for original illustration: working at a desk with a laptop',
  },
};
