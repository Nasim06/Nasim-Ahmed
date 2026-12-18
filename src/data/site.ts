/**
 * Site-wide identity and links. Edit here; every page and future homepage reads from this.
 */
export const site = {
  name: 'Nasim Ahmed',
  role: 'Full-stack Software Engineer',
  pitch:
    'I build case management software for the UK public sector and use AI to help test legacy APIs.',
  description:
    'Nasim Ahmed — full-stack software engineer (TypeScript, Node.js, Java, PostgreSQL). Selected work, case studies and experience.',
  location: 'Hitchin, UK',
  openToWork: true,
  availability: 'Open to new roles',
  availabilityDetail:
    'I’m looking for full-stack, back-end or AI engineering roles, mainly with London teams. I prefer remote work and I’m open to hybrid roles.',
  /** Short "what I'm doing now" line in the hero. Leave empty to hide it. */
  now: 'I’m planning a T3 fork that brings agents from different providers into one IDE, with task scheduling and shared project docs.',
  links: {
    cv: '',
    github: 'https://github.com/Nasim06',
    linkedin: 'https://www.linkedin.com/in/nasim-ahmed-2a528b148/',
    email: 'Nasimahmed_06@hotmail.co.uk',
  },
  about: [
    "I'm a full-stack software engineer with four years' experience building SaaS products. At Goss Interactive I'm building the data layer for a new version of the case management software UK councils use to handle residents’ requests. Before that, I spent two years at Engage Hub building reports on customer communications in Java and moving individual field types from jQuery to React.",
    "I learnt C in my own time because I wanted to understand what happens underneath the tools I use every day. At Goss, I led the move from Jest to Vitest and introduced AI-assisted testing for legacy APIs. I'm looking for a role with more ownership, where I can take work from design through to production.",
    "Away from the keyboard I do martial arts and run, and I love learning languages: I speak English and Bengali, get by in Spanish, and I'm learning Japanese.",
  ],
  skills: [
    {
      group: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Java', 'Python', 'Bash', 'HTML/CSS'],
    },
    {
      group: 'Frameworks & testing',
      items: ['Node.js', 'React', 'Django', 'JSP', 'Vitest', 'Jest'],
    },
    {
      group: 'AI tools & integration',
      items: ['Claude', 'ChatGPT', 'Codex CLI', 'MCP', 'Coplay Unity MCP'],
    },
    { group: 'Data & tooling', items: ['PostgreSQL', 'MySQL', 'Linux', 'Jenkins', 'Git', 'SVN'] },
  ],
} as const;
