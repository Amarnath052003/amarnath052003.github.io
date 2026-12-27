export const E_FILING_CASE_STUDY = {
  slug: '/projects/e-filing',
  eyebrow: 'Project Overview',
  title: 'Income Tax e-Filing.',
  subtitle:
    'I redesigned the Income Tax e-Filing Portal to make it easier for taxpayers to find services, understand information and navigate the website.',
  heroIllustration: {
    src: '/assets/illustrations/project-present.webp',
    alt: 'Character illustration presenting the e-Filing redesign',
  },
  cover: {
    src: '/assets/projects/e-filing/cover.webp',
    alt: 'Income Tax e-Filing Portal UX Audit & Redesign cover displaying current and redesigned interfaces',
    maxWidth: 1050,
  },
  metadata: [
    { label: 'Role', value: 'UI/UX Designer' },
    { label: 'Duration', value: '3 Days' },
    { label: 'Type', value: 'Personal Project' },
  ],
  problem: {
    label: 'The Problem',
    heading: 'Why I redesigned it.',
    description:
      'The existing website has too many navigation options, confusing tax terms and a cluttered layout. Users often struggle to find what they need.',
    painPoints: [
      { number: '01', text: 'Too many options.' },
      { number: '02', text: 'Confusing language.' },
      { number: '03', text: 'Cluttered layout.' },
    ],
    illustration: {
      src: '/assets/illustrations/project-audit.webp',
      alt: 'Character illustration investigating the existing interface',
    },
    auditImage: {
      src: '/assets/projects/e-filing/ui-audit.webp',
      alt: 'Annotated review of the existing Income Tax e-Filing homepage',
      maxWidth: 780,
    },
  },
  approach: {
    label: 'Approach',
    heading: 'My design approach.',
    intro:
      'I reorganized the navigation, highlighted important services and simplified the layout to make the website easier to use.',
    illustration: {
      src: '/assets/illustrations/project-design.webp',
      alt: 'Character illustration sketching the simplified interface on a board',
    },
    decisions: [
      {
        number: '01',
        title: 'Simplify navigation.',
        description: 'Group related services together.',
      },
      {
        number: '02',
        title: 'Prioritize important actions.',
        description: 'Make essential tasks easier to find.',
      },
      {
        number: '03',
        title: 'Reduce visual clutter.',
        description: 'Create a cleaner, more consistent interface.',
      },
    ],
  },
  redesign: {
    label: 'The Redesign',
    beforeAfterHeading: 'Before & After',
    comparisonImage: {
      src: '/assets/projects/e-filing/comparison.webp',
      alt: 'Side-by-side comparison of current and redesigned Income Tax e-Filing interface elements',
      maxWidth: 1050,
    },
    finalHeading: 'Final Design',
    finalMockupsImage: {
      src: '/assets/projects/e-filing/final-mockups.webp',
      alt: 'Final redesigned Income Tax e-Filing Portal mockups across desktop, mobile, and tablet devices',
      maxWidth: 1050,
    },
    chatbot: {
      badge: 'Proposed Feature',
      heading: 'Help when you need it',
      description:
        'A proposed AI assistant to help users find answers to common tax-related questions.',
      image: {
        src: '/assets/projects/e-filing/chatbot.webp',
        alt: 'Design concept for an AI Chatbot Assistant integrated into the e-Filing portal',
        maxWidth: 620,
      },
    },
  },
  behindScenes: {
    label: 'Behind the Scenes',
    heading: 'Research & testing.',
    summary:
      'I reviewed the existing website, interviewed users, surveyed three participants and tested the redesigned interface.',
    facts: [
      { label: 'Duration', value: '3 Days' },
      { label: 'Survey', value: '3 Participants' },
      { label: 'Process', value: 'Research, redesign & user testing' },
    ],
    illustration: {
      src: '/assets/illustrations/project-testing.webp',
      alt: 'Character illustration holding a research clipboard',
    },
    expandable: {
      label: 'Explore research & design process',
      reviews: {
        title: 'User Reviews',
        insights: [
          'Users struggled to find the right ITR forms.',
          'Technical tax terms created confusion and stress.',
          'Too many menu options and missing feedback made simple tasks harder.',
        ],
        image: {
          src: '/assets/projects/e-filing/user-reviews.webp',
          alt: 'Collected user reviews highlighting friction points on the Income Tax e-Filing portal',
          maxWidth: 850,
        },
      },
      survey: {
        title: 'Survey Results',
        note: 'The survey asked three participants about how often they visit, homepage clarity, quick links and overall satisfaction.',
        image: {
          src: '/assets/projects/e-filing/survey.webp',
          alt: 'User survey responses exploring homepage clarity, quick links, and overall portal satisfaction',
          maxWidth: 850,
        },
      },
      personas: {
        title: 'User Personas',
        profiles: [
          {
            name: 'Rajesh — Small Business Owner',
            summary:
              'Needs to file business tax returns accurately, track refunds and understand complex forms.',
          },
          {
            name: 'Priya — First-Time Salaried Taxpayer',
            summary:
              'Needs to pick the right ITR form, understand deductions and file with minimal confusion.',
          },
        ],
        image: {
          src: '/assets/projects/e-filing/personas.webp',
          alt: 'Side-by-side user personas for Rajesh, Small Business Owner, and Priya, First-Time Salaried Taxpayer',
          maxWidth: 960,
        },
      },
      auditCategories: [
        {
          number: '01',
          title: 'Navigation',
          description:
            'Too many menu options and unfamiliar terms make it hard for first-time visitors to get started.',
        },
        {
          number: '02',
          title: 'Visual Consistency',
          description:
            'Outdated styling, uneven typography and tight spacing reduce clarity.',
        },
        {
          number: '03',
          title: 'Mobile Experience',
          description:
            'Some buttons and forms are hard to tap on smaller screens, with horizontal scrolling on certain devices.',
        },
        {
          number: '04',
          title: 'Accessibility',
          description:
            'Low contrast and limited screen reader support create barriers for users.',
        },
        {
          number: '05',
          title: 'Loading & Feedback',
          description:
            'Slow loading during peak hours without clear progress indicators leaves users unsure.',
        },
        {
          number: '06',
          title: 'Session & Trust',
          description:
            'Missing session timeout warnings can interrupt tasks unexpectedly.',
        },
      ],
      principles: [
        "Hick's Law",
        "Fitts's Law",
        'Law of Proximity',
        "Jakob's Law",
        "Miller's Law",
        'Aesthetic-Usability Effect',
        "Tesler's Law",
        'Serial Position Effect',
        'Doherty Threshold',
        'Von Restorff Effect',
        'Feedback Principle',
      ],
      problemSolutions: [
        {
          problem: 'Confusing terms and too many form choices.',
          solution:
            'Simplified navigation, clearer categories and a proposed form finder.',
        },
        {
          problem: 'Little guidance during multi-step filing.',
          solution:
            'A proposed step-by-step filing guide with helpful tips and progress indicators.',
        },
        {
          problem: 'Hard to track deadlines and refund status.',
          solution:
            'A proposed dashboard with reminders, deadlines and live status updates.',
        },
        {
          problem: 'Dated and crowded layout.',
          solution:
            'Cleaner hierarchy, consistent icons and generous spacing.',
        },
        {
          problem: 'Accessibility barriers for different users.',
          solution:
            'A proposed Simple Mode or Senior Mode with larger text and higher contrast.',
        },
      ],
    },
  },
  footer: {
    behanceUrl:
      'https://www.behance.net/gallery/233949321/e-Filling-UX-Audit-and-Redesign',
    behanceLabel: 'View Full Case Study on Behance',
    backLabel: 'Back to All Projects',
    nextProject: {
      label: 'Next Project',
      title: 'Infera, Infotainment System',
      status: 'View Case Study →',
      href: '/projects/infera',
    },
  },
};
