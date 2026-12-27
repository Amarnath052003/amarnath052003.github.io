export const INFERA_CASE_STUDY = {
  slug: '/projects/infera',
  template: 'automotive',
  accentColor: '#FF7A00',
  eyebrow: '02 / AUTOMOTIVE UI DESIGN',
  title: 'Infera.',
  subtitle: 'Essential driving information. One intuitive interface.',
  description:
    'A car infotainment UI concept designed for fuel-powered, hybrid and electric vehicles.',
  cover: {
    src: '/assets/projects/infera/cover.webp',
    alt: 'Infera Smart Car Infotainment System mounted in a vehicle dashboard',
    maxWidth: 1100,
  },
  metadata: [
    { label: 'Project', value: 'Personal Sprint' },
    { label: 'Role', value: 'Sole UI/UX Designer' },
    { label: 'Duration', value: '1 Day' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Year', value: '2025' },
  ],
  overview: {
    label: 'Project Overview',
    heading: 'Designed for the drive.',
    description:
      'I wanted to create an interface that brings driving information, navigation, music and essential controls together without overwhelming the driver.',
    illustration: {
      src: '/assets/illustrations/project-present.webp',
      alt: 'Character illustration presenting the Infera infotainment design',
    },
  },
  approach: {
    label: 'Approach',
    heading: 'My design approach.',
    illustration: {
      src: '/assets/illustrations/project-design.webp',
      alt: 'Character illustration sketching the infotainment layout on a board',
    },
    decisions: [
      {
        number: '01',
        title: 'Easy to read.',
        description:
          'Organized important driving information into a clear dashboard.',
      },
      {
        number: '02',
        title: 'Easy to access.',
        description:
          'Used consistent navigation to make switching between features straightforward.',
      },
      {
        number: '03',
        title: 'Visually focused.',
        description:
          'Combined dark surfaces, orange accents and clear typography to create a modern automotive interface.',
      },
    ],
  },
  identity: {
    label: 'Visual Identity',
    heading: 'A focused visual identity.',
    brandImage: {
      src: '/assets/projects/infera/brand.webp',
      alt: 'Infera brand mark and orange wordmark on dark automotive surface',
      maxWidth: 650,
    },
    swatches: [
      { name: 'Primary Accent', hex: '#FF7A00' },
      { name: 'Secondary Colour', hex: '#FFFFFF' },
    ],
    typography: {
      label: 'Interface Typography',
      family: 'Rubik',
      specimen: 'Aa Bb Cc 0123456789',
      caption: 'Geometric sans-serif used across the interface.',
    },
  },
  showcase: {
    label: 'Interface Showcase',
    heading: 'Everything within reach.',
    primaryScreens: [
      {
        number: 'SCREEN 01',
        title: 'Dashboard',
        description: 'Essential driving and vehicle information in one place.',
        image: {
          src: '/assets/projects/infera/dashboard.webp',
          alt: 'Infera Dashboard screen showing vehicle status, speed, time, turn-by-turn navigation, and music player',
          maxWidth: 1050,
        },
      },
      {
        number: 'SCREEN 02',
        title: 'Navigation & Music',
        description: 'Directions and entertainment within a single view.',
        image: {
          src: '/assets/projects/infera/navigation-media.webp',
          alt: 'Infera split-screen Navigation and Music interface',
          maxWidth: 1050,
        },
      },
    ],
    secondaryScreens: [
      {
        number: 'SCREEN 03',
        title: 'Phone & Contacts',
        description: 'A dedicated interface for calls and contacts.',
        image: {
          src: '/assets/projects/infera/phone.webp',
          alt: 'Infera Phone and Contacts screen for hands-free calling',
          maxWidth: 850,
        },
      },
      {
        number: 'SCREEN 04',
        title: 'Settings',
        description: 'Organized system preferences and controls.',
        image: {
          src: '/assets/projects/infera/settings.webp',
          alt: 'Infera Settings screen showing vehicle and system controls',
          maxWidth: 850,
        },
      },
    ],
  },
  finalExperience: {
    label: 'Final Experience',
    heading: 'Infera on the road.',
    image: {
      src: '/assets/projects/infera/final-mockup.webp',
      alt: 'Infera infotainment display integrated inside a modern car cockpit',
      maxWidth: 1100,
    },
  },
  reflection: {
    label: 'Reflection',
    heading: 'A one-day design sprint.',
    description:
      'I designed Infera independently in a one-day design sprint using Figma and conducted user testing. The project helped me explore how visual clarity and functionality can work together in an automotive interface.',
  },
  footer: {
    behanceUrl:
      'https://www.behance.net/gallery/233583387/Infotainment-System-Infera',
    behanceLabel: 'View Original Project on Behance',
    backLabel: 'Back to Work',
    nextProject: {
      label: 'Next Project',
      title: 'redBus Watch UI',
      status: 'View Case Study →',
      href: '/projects/redbus',
      cover: {
        src: '/assets/projects/redbus/cover.webp',
        alt: 'redBus Watch UI cover preview',
      },
    },
  },
};
