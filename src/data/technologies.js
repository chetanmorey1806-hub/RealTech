export const techGroups = [
  {
    title: 'Frontend',
    icon: 'monitor',
    text: 'The layer your users actually touch — built accessible, responsive and fast.',
    items: [
      { name: 'HTML', note: 'Semantic, accessible markup' },
      { name: 'CSS', note: 'Flexbox, Grid, animations' },
      { name: 'JavaScript', note: 'ES2023, async patterns' },
      { name: 'TypeScript', note: 'Typed, safer codebases' },
      { name: 'React.js', note: 'Hooks, context, state' },
      { name: 'Next.js', note: 'SSR, SSG, App Router' },
      { name: 'Angular', note: 'Enterprise SPAs, RxJS' },
      { name: 'Vue.js', note: 'Composition API' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    text: 'APIs and business logic designed for load, security and clean maintenance.',
    items: [
      { name: 'Node.js', note: 'Event-driven services' },
      { name: 'Express.js', note: 'REST APIs, middleware' },
      { name: 'Python', note: 'Scripting, automation, AI' },
      { name: 'Django', note: 'Batteries-included web apps' },
      { name: 'Flask', note: 'Lightweight microservices' },
      { name: 'Java', note: 'Enterprise-grade systems' },
      { name: 'Spring Boot', note: 'Microservices, JPA' },
      { name: 'PHP', note: 'Rapid web backends' },
      { name: 'Laravel', note: 'Eloquent, queues, auth' },
      { name: 'C# / .NET', note: 'ASP.NET Core APIs' },
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    text: 'Schemas designed for the reports you will need two years from now.',
    items: [
      { name: 'MySQL', note: 'Relational, transactional' },
      { name: 'PostgreSQL', note: 'JSONB, advanced queries' },
      { name: 'MongoDB', note: 'Document store, aggregation' },
      { name: 'Firebase', note: 'Realtime data, auth' },
    ],
  },
  {
    title: 'Other Technologies',
    icon: 'rocket',
    text: 'The tooling that keeps releases safe, repeatable and observable.',
    items: [
      { name: 'Git & GitHub', note: 'Branching, PR reviews' },
      { name: 'Docker', note: 'Containerised environments' },
      { name: 'AWS', note: 'EC2, S3, RDS, CloudFront' },
      { name: 'REST API', note: 'Versioned, documented' },
      { name: 'JWT Authentication', note: 'Token-based security' },
      { name: 'Cloud Deployment', note: 'CI/CD pipelines' },
    ],
  },
];

export const allTech = techGroups.flatMap((g) => g.items.map((i) => i.name));
