/**
 * Edit this file as your resume, links, and story evolve.
 * Copy is written for recruiters: quick scan + deeper read.
 */

export const site = {
  name: 'Ashwini',
  title: 'Senior .NET Full Stack Developer',

  /** One line for the top of the page — who you are for a hiring manager */
  hiringLine:
    'Full stack engineer shipping dependable products across .NET, APIs, cloud, and React.',

  /** Short hook under the role — still skimmable */
  tagline:
    'I turn fuzzy requirements into calm architecture, clear milestones, and code that the next person will thank you for.',

  /** Ribbon / banner — availability, location, role types */
  recruiterBanner:
    'Open to senior / lead full stack roles · .NET & cloud heavy stacks · Remote or hybrid',

  /** Sidebar “at a glance” for HR screeners */
  glance: [
    { label: 'Focus', value: '.NET, APIs, Azure, React' },
    { label: 'Strength', value: 'Ownership end-to-end' },
    { label: 'Style', value: 'Clear docs & handoffs' },
  ],

  /** Longer read — multiple short paragraphs beat one wall of text */
  aboutParagraphs: [
    `I have spent my recent years inside real product teams: prioritization, stakeholders, production incidents, and the quiet work of keeping releases boring in a good way.`,
    `Technically, I lean on ASP.NET Core, SQL Server, and Azure for the backbone, then React (or similar) where users live. I care about boundaries between services, observability, and contracts that do not surprise the next developer.`,
    `If you are skimming: I am the person who asks “what does good look like for the team in six months?” and then backs it up with diagrams, tests, and incremental delivery.`,
  ],

  /** Pull quote — personality without fluff */
  philosophy:
    'Great hiring is a two-way fit. I look for teams that value clarity, kindness under pressure, and honest trade-offs.',

  /** Bullet-style value props — numbers optional in copy */
  valueProps: [
    {
      title: 'Product sense with an engineer’s lens',
      body: 'I translate roadmap language into technical options, risks, and a sensible sequence so delivery stays predictable.',
    },
    {
      title: 'Reliable systems, not heroics',
      body: 'I design for failure modes, performance budgets, and operability — so on-call stays human and incidents get shorter over time.',
    },
    {
      title: 'Communication that respects time',
      body: 'Written updates, crisp PRs, and async-friendly decisions. I would rather over-document a handoff than leave tribal knowledge behind.',
    },
  ],

  skillGroups: [
    {
      title: 'Backend & APIs',
      items: ['.NET Core', 'ASP.NET Core Web API', 'Microservices'],
    },
    {
      title: 'Data & platform',
      items: ['SQL Server', 'Azure', 'Redis'],
    },
    {
      title: 'Frontend',
      items: ['React', 'TypeScript-friendly stacks'],
    },
  ],

  projects: [
    {
      name: 'CRM Platform',
      summary:
        'Workflows, integrations, and reporting for revenue teams — balancing flexibility with guardrails.',
      outcome: 'Fewer manual hops between tools; clearer audit trail for customer touchpoints.',
    },
    {
      name: 'Arc Ticketing',
      summary:
        'High-volume ticketing with an emphasis on latency, queues, and support-team ergonomics.',
      outcome: 'Faster triage paths and more predictable peak-hour behavior.',
    },
    {
      name: 'ArcDoc Share',
      summary:
        'Secure document sharing with collaboration patterns that respect permissions at every step.',
      outcome: 'Reduced “wrong file version” friction for distributed teams.',
    },
    {
      name: 'E-Sign System',
      summary:
        'End-to-end signing flows with attention to compliance-friendly events and storage lifecycle.',
      outcome: 'Shorter contract cycle time with fewer integration surprises.',
    },
  ],

  resumePath: '/Ashwini_Resume.pdf',
  resumeDownloadName: 'Ashwini_Resume.pdf',

  resumeTeaser:
    'Prefer the full timeline, titles, and dates? The PDF mirrors what I would walk through in a first conversation.',

  /** `navigate`: "resume" | "#anchor" | "linkedin" | "github" */
  skimCards: [
    {
      title: 'Resume first',
      body: 'One PDF with roles, impact, and skills — ideal for your ATS or inbox.',
      linkLabel: 'Download PDF',
      navigate: 'resume',
    },
    {
      title: 'Proof in the work',
      body: 'Representative products below — each line is written so you can map it to your stack.',
      linkLabel: 'Jump to projects',
      navigate: '#projects',
    },
    {
      title: 'Cross-check online',
      body: 'GitHub for code habits; LinkedIn for endorsements and trajectory.',
      linkLabel: 'Open LinkedIn',
      navigate: 'linkedin',
    },
  ],

  links: {
    email: 'aswinib0910@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aswini-baskar-378799185',
    github: 'https://github.com/your-username',
  },

  contactIntro:
    'Recruiters: a short note with role, stack, and comp band gets the fastest reply. Hiring managers: happy to walk through architecture on a call.',
}
