export const REDBUS_CASE_STUDY = {
  slug: '/projects/redbus',
  template: 'wearable',
  accentColor: '#D84E55',
  eyebrow: '03 / WEARABLE UI DESIGN',
  title: 'redBus Watch UI.',
  subtitle: 'Your journey. Right on your wrist.',
  description:
    "A smartwatch companion app concept that brings bus tickets, trip details and live tracking directly to the traveller's wrist.",
  conceptNote: 'Independent design concept — not an official redBus product.',
  cover: {
    src: '/assets/projects/redbus/cover.webp',
    alt: 'redBus Watch UI smartwatch companion concept cover',
    maxWidth: 860,
  },
  metadata: [
    { label: 'Project', value: 'Personal Concept' },
    { label: 'Role', value: 'Sole UI/UX Designer' },
    { label: 'Tool', value: 'Figma' },
    { label: 'Year', value: '2025' },
    { label: 'Platform', value: 'Smartwatch' },
  ],
  problem: {
    label: 'The Problem',
    heading: 'Travel is already busy enough.',
    paragraphs: [
      'Accessing bus tickets on a phone can be inconvenient, especially when carrying luggage or rushing to a boarding point.',
      'I wanted to explore a quicker and more accessible way to access essential travel information.',
    ],
    challenges: [
      'Finding tickets quickly at boarding points.',
      'Repeatedly accessing a phone during travel.',
      'Checking bus location and boarding information on the go.',
    ],
    illustration: {
      src: '/assets/illustrations/project-audit.webp',
      alt: 'Character illustration investigating travel friction',
    },
  },
  solution: {
    label: 'The Solution',
    heading: 'Less searching. More travelling.',
    description:
      "A smartwatch interface that connects with the user's redBus account and brings essential travel information into one compact experience.",
    features: [
      {
        number: '01',
        title: 'Quick ticket access',
        description:
          'View upcoming bookings and confirmed trip information directly on the smartwatch.',
      },
      {
        number: '02',
        title: 'Live bus tracking',
        description: 'Check the bus location and follow its journey.',
      },
      {
        number: '03',
        title: 'Travel reminders',
        description:
          'Receive proposed boarding reminders and arrival alerts.',
        badge: 'Proposed',
      },
    ],
    mockupImage: {
      src: '/assets/projects/redbus/tracking-mockup.webp',
      alt: 'redBus Watch UI live bus tracking screen',
      maxWidth: 360,
    },
  },
  approach: {
    label: 'My Design Approach',
    heading: 'Designed for smaller screens.',
    decisions: [
      {
        number: '01',
        title: 'Quick access.',
        description: 'Make upcoming bookings easy to find.',
      },
      {
        number: '02',
        title: 'Essential information.',
        description:
          'Prioritize trip details and tracking information within a limited screen space.',
      },
      {
        number: '03',
        title: 'Simple interactions.',
        description:
          'Keep the journey from account syncing to bus tracking straightforward.',
      },
    ],
    illustration: {
      src: '/assets/illustrations/project-design.webp',
      alt: 'Character illustration sketching the smartwatch interface',
    },
  },
  splash: {
    label: 'Brand Recognition',
    heading: 'A familiar beginning.',
    screenImage: {
      src: '/assets/projects/redbus/splash.webp',
      alt: 'redBus Watch UI splash screen',
      maxWidth: 230,
    },
    mockupImage: {
      src: '/assets/projects/redbus/splash-mockup.webp',
      alt: 'redBus Watch UI splash screen displayed on a smartwatch mockup',
      maxWidth: 360,
      transparent: true,
    },
  },
  journey: {
    label: 'User Journey',
    heading: 'From booking to boarding.',
    description:
      "A simple flow that connects the user's account, displays upcoming bookings and provides access to trip details and bus tracking.",
    syncStep: {
      number: 'STEP 01',
      title: 'Connect your account',
      description:
        'Connect an existing redBus account to access upcoming bookings.',
      states: [
        'Sync your account.',
        'Syncing your account.',
        'Account synced.',
      ],
      image: {
        src: '/assets/projects/redbus/account-sync.webp',
        alt: 'redBus Watch UI account sync screen',
        maxWidth: 250,
      },
    },
    connectedSteps: [
      {
        number: 'STEP 02',
        title: 'View bookings',
        description:
          'Find upcoming bus journeys directly from the smartwatch.',
        image: {
          src: '/assets/projects/redbus/bookings.webp',
          alt: 'redBus Watch UI upcoming bookings list',
          maxWidth: 250,
        },
      },
      {
        number: 'STEP 03',
        title: 'Check trip details',
        description: 'Access essential information about the selected journey.',
        image: {
          src: '/assets/projects/redbus/trip-details.webp',
          alt: 'redBus Watch UI trip details screen',
          maxWidth: 250,
        },
      },
      {
        number: 'STEP 04',
        title: 'Track your bus',
        description:
          'View the bus location through the tracking interface.',
        image: {
          src: '/assets/projects/redbus/live-tracking.webp',
          alt: 'redBus Watch UI live tracking map screen',
          maxWidth: 250,
        },
      },
    ],
  },
  finalProduct: {
    label: 'Final Showcase',
    heading: 'Ready for the journey.',
    description: 'Essential travel information, designed for your wrist.',
    image: {
      src: '/assets/projects/redbus/final-mockup.webp',
      alt: 'redBus Watch UI bookings screen on an angled smartwatch mockup',
      maxWidth: 560,
      transparent: true,
    },
  },
  reflection: {
    label: 'Reflection',
    heading: 'Small screen. Essential information.',
    description:
      'This project helped me explore how a familiar travel experience could be adapted to a smaller screen by focusing on essential information and straightforward interactions.',
  },
  footer: {
    behanceUrl: 'https://www.behance.net/gallery/232088557/redBus-Watch-UI',
    behanceLabel: 'View Original Project on Behance',
    closing: {
      heading: 'Have something in mind?',
      primaryLabel: "Let's Talk",
      secondaryLabel: 'Back to Work',
    },
  },
};
