export const profile = {
  name: 'Goran Atanasovski',
  firstName: 'Goran',
  role: 'Senior Software Engineer',
  location: 'Helsinki, Finland',
  headline:
    'Software engineer focused on web platforms, system architecture, and AI-native development.',
  summary:
    "Over the past 13+ years, I've built production software across SaaS, fintech, banking, and gaming, from Java enterprise backends and serverless AWS platforms to React web apps and Flutter mobile clients. Previously co-founded Riimu Solutions and led engineering through its acquisition by Integrify. Now at Netflix (Next Games).",
  links: {
    linkedin: 'https://www.linkedin.com/in/gatanaso',
    github: 'https://github.com/gatanaso',
  },
  focusAreas: [
    {
      id: 'software-architecture-end-to-end-delivery',
      number: '01',
      title: 'Software Architecture & End-to-End Delivery',
      description:
        "Owning technical direction from scoping to production. I've designed multi-module SaaS architectures, shared OIDC/auth libraries, and turnkey systems combining React, Flutter, Node.js, AWS, and PostgreSQL.",
      technologies: ['System Design', 'TypeScript', 'AWS', 'PostgreSQL', 'DynamoDB'],
      icon: 'layers',
      size: 'large',
    },
    {
      id: 'ai-native-software-engineering',
      number: '02',
      title: 'AI-Native Software Engineering',
      description:
        'Using agentic workflows for feature development, architecture exploration, and faster iteration, and helping teams adopt AI practices pragmatically. Also focused on making internal tools AI-ready and integrating AI capabilities into existing workflows.',
      technologies: ['Agentic Development', 'AI Workflows', 'Team Adoption'],
      icon: 'terminal',
      size: 'small',
    },
    {
      id: 'web-platforms-modernization',
      number: '03',
      title: 'Web Platforms & Modernization',
      description:
        'Taking complex, long-lived codebases and making them maintainable without stopping delivery. Built backend-configured dynamic UIs, led major framework upgrades (such as React 16 to 18), and shipped shared design systems.',
      technologies: ['React', 'Design Systems', 'Migrations', 'OIDC / Auth'],
      icon: 'blocks',
      size: 'small',
    },
    {
      id: 'cloud-mobile-cross-stack-foundations',
      number: '04',
      title: 'Cloud, Mobile & Cross-Stack Foundations',
      description:
        'Comfortable well beyond the browser. Over six years building AWS serverless backends, DynamoDB and PostgreSQL data layers, and Flutter iOS/Android apps, backed by an earlier foundation in enterprise Java and Spring systems.',
      technologies: ['AWS Serverless', 'Flutter', 'Node.js', 'Java / Spring'],
      icon: 'cloud',
      size: 'large',
    },
  ],
  experience: [
    {
      id: 'next-games',
      company: 'Netflix (Next Games)',
      title: 'Senior Software Engineer',
      period: 'Since 2026',
      description:
        'Building games for Netflix members as part of a cross-functional product team.',
      highlights: [],
    },
    {
      id: 'integrify',
      company: 'Integrify',
      title: 'Senior Software Engineer',
      period: '2025 – 2026',
      description:
        'Joined after Integrify acquired Riimu Solutions and stayed on as lead developer for our largest international SaaS client.',
      highlights: [
        'Led ongoing architecture and platform evolution across a multi-module enterprise HSEQ product.',
        'Helped drive adoption of AI-assisted and agentic development practices across the engineering team.',
      ],
      tags: ['TypeScript', 'React', 'Architecture', 'Agentic Workflows'],
    },
    {
      id: 'riimu-solutions',
      company: 'Riimu Solutions',
      title: 'Co-Founder & Senior Software Engineer',
      period: '2019 – 2025',
      description:
        'Co-founded the consultancy and owned technical architecture and delivery across SaaS, cloud, and mobile projects through its acquisition.',
      highlights: [
        'Led frontend architecture for a multi-year rewrite of a large-scale HSEQ platform, including a backend-configured dynamic UI, React 16 to 18 migration, shared component library, and internal OIDC auth library.',
        'Delivered a turnkey field-reporting system for a construction company (Flutter mobile app, React admin UI, Node.js, PostgreSQL, AWS Lambda, Cognito, S3, API Gateway, RDS) on time and on budget.',
        'Shipped iOS and Android Flutter apps with native payment SDK integrations and JSON-driven forms, backed by AWS, DynamoDB, and PostgreSQL.',
      ],
      tags: ['TypeScript', 'React', 'AWS', 'PostgreSQL', 'DynamoDB', 'Flutter', 'Node.js'],
    },
    {
      id: 'vaadin',
      company: 'Vaadin',
      title: 'Vaadin Expert (previously Specialist, Developer)',
      period: '2016 – 2019',
      description:
        'Consulted onsite and remotely across Finland, the US, Spain, and Australia on architecture reviews, performance fixes, and legacy migrations.',
      highlights: [
        "Modernized a fintech company's core billing and accounting platform, owning UI architecture while building supporting Java and SQL backend services.",
        'Helped rebuild the Vaadin Directory with new Spring and Java backend services and backward-compatible APIs.',
        'Led migration planning and architecture reviews for banking, public-sector, and enterprise systems across Europe and the US.',
      ],
      tags: ['Java', 'Spring', 'Vaadin', 'SQL', 'REST', 'Architecture'],
    },
    {
      id: 'netcetera',
      company: 'Netcetera',
      title: 'Software Engineer',
      period: '2013 – 2016',
      description:
        'Built and maintained enterprise financial and e-commerce software in distributed agile teams for European clients.',
      highlights: [
        'Developed backend services, system integrations, and web UIs for a global bank using Java, Spring MVC, and JPA/Hibernate.',
        'Built a multi-tenant ski ticketing web shop integrating external weather, resort, and payment systems.',
      ],
      tags: ['Java', 'Spring MVC', 'JPA / Hibernate', 'JavaScript', 'SQL'],
    },
  ],
  skills: {
    'AI & Engineering Workflows': [
      'Agentic Development',
      'AI-Assisted SDLC',
      'System Architecture',
      'CI/CD',
      'GitHub Actions',
    ],
    'Backend, Cloud & Data': [
      'AWS (Lambda, S3, Cognito, RDS)',
      'PostgreSQL',
      'DynamoDB',
      'Node.js',
      'REST / GraphQL',
      'Python',
      'Java',
    ],
    'Web & Mobile': [
      'TypeScript',
      'React',
      'Flutter',
      'Design Systems',
      'OIDC / Auth',
      'Tailwind CSS',
    ],
  },
} as const
