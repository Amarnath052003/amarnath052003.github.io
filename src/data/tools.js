// Official local SVG logos live in public/assets/tools/

export const TOOLS_DATA = {
  eyebrow: 'MY CREATIVE TOOLKIT',
  heading: 'The tools behind my ideas.',
  description:
    'From exploring ideas to designing interfaces and bringing experiences to life.',
  illustration: {
    src: '/assets/illustrations/tools-character.png',
    alt: 'Character illustration representing tools used in the design workflow',
  },
  primaryCategories: [
    {
      title: 'UI/UX & Prototyping',
      items: [
        { name: 'Figma', logoSrc: '/assets/tools/figma.svg' },
        { name: 'Sketch', logoSrc: '/assets/tools/sketch.svg' },
        { name: 'Framer', logoSrc: '/assets/tools/framer.svg' },
        { name: 'Adobe XD', logoSrc: null, mark: 'Xd' },
      ],
    },
    {
      title: 'Research & Collaboration',
      items: [
        { name: 'FigJam', logoSrc: null, mark: 'Fj' },
        { name: 'Miro', logoSrc: '/assets/tools/miro.svg' },
      ],
    },
  ],
  secondaryCategories: [
    {
      title: 'Visual & 3D Design',
      items: [
        { name: 'Adobe Photoshop', logoSrc: null, mark: 'Ps' },
        { name: 'Adobe Illustrator', logoSrc: null, mark: 'Ai' },
        { name: 'Canva', logoSrc: '/assets/tools/canva.svg' },
        { name: 'Blender', logoSrc: '/assets/tools/blender.svg' },
      ],
    },
    {
      title: 'AI & Creative Exploration',
      items: [
        { name: 'ChatGPT', logoSrc: '/assets/tools/chatgpt.svg' },
        { name: 'Claude', logoSrc: '/assets/tools/claude.svg' },
        { name: 'Google Gemini', logoSrc: '/assets/tools/gemini.svg' },
        { name: 'Midjourney', logoSrc: null, mark: 'Mj' },
        { name: 'Google Flow', logoSrc: null, mark: 'Fl' },
      ],
    },
    {
      title: 'Development & Implementation',
      items: [
        { name: 'Google Antigravity', logoSrc: null, mark: 'Ag' },
        { name: 'HTML', logoSrc: '/assets/tools/html5.svg' },
        { name: 'React', logoSrc: '/assets/tools/react.svg' },
        { name: 'GitHub', logoSrc: '/assets/tools/github.svg' },
      ],
    },
  ],
};
