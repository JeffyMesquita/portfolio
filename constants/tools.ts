export type ToolCategory =
  | 'assistants'
  | 'ides-design'
  | 'frontend-ui'
  | 'backend-data'
  | 'workflow-testing';
export interface Tool {
  title: string;
  category: ToolCategory;
  description: string;
  image: string;
  link: string;
}

export const TOOL_GROUPS: { category: ToolCategory; label: string }[] = [
  { category: 'assistants', label: 'Assistentes de desenvolvimento' },
  { category: 'ides-design', label: 'IDEs e design' },
  { category: 'frontend-ui', label: 'Frontend e UI' },
  { category: 'backend-data', label: 'Backend e dados' },
  { category: 'workflow-testing', label: 'Workflow e testes' },
];
export const TOOLS: Tool[] = [
  // IDEs & Editores
  {
    title: 'VS Code',
    category: 'ides-design',
    description: 'Editor de código',
    image: '/vscode.png',
    link: 'https://code.visualstudio.com/',
  },
  {
    title: 'Cursor AI',
    category: 'ides-design',
    description: 'IDE com IA',
    image: '/cursor.png',
    link: 'https://cursor.sh/',
  },
  // Assistentes de desenvolvimento
  {
    title: 'Codex (ChatGPT)',
    category: 'assistants',
    description: 'Assistente de desenvolvimento',
    image: '/codex.svg',
    link: 'https://openai.com/codex/get-started/',
  },
  {
    title: 'Claude',
    category: 'assistants',
    description: 'Assistente de IA',
    image: '/claude.svg',
    link: 'https://claude.ai/',
  },
  {
    title: 'Antigravity',
    category: 'assistants',
    description: 'IDE com agentes',
    image: '/antigravity.svg',
    link: 'https://antigravity.google/',
  },
  // Design & UI
  {
    title: 'Figma',
    category: 'ides-design',
    description: 'Design & Prototipação',
    image: '/figma.png',
    link: 'https://www.figma.com/',
  },
  // Frontend
  {
    title: 'React',
    category: 'frontend-ui',
    description: 'Framework Frontend',
    image: '/reactjs.png',
    link: 'https://reactjs.org/',
  },
  {
    title: 'Next.js',
    category: 'frontend-ui',
    description: 'Framework React',
    image: '/nextjs.png',
    link: 'https://nextjs.org/',
  },
  {
    title: 'TypeScript',
    category: 'frontend-ui',
    description: 'Superset JavaScript',
    image: '/typescript.png',
    link: 'https://www.typescriptlang.org/',
  },
  {
    title: 'Tailwind CSS',
    category: 'frontend-ui',
    description: 'Framework CSS',
    image: '/tailwindcss.png',
    link: 'https://tailwindcss.com/',
  },
  {
    title: 'Shadcn/UI',
    category: 'frontend-ui',
    description: 'Component Library',
    image: '/shadcn.png',
    link: 'https://ui.shadcn.com/',
  },
  {
    title: 'Tamagui',
    category: 'frontend-ui',
    description: 'UI Kit Universal',
    image: '/tamagui.png',
    link: 'https://tamagui.dev/',
  },
  {
    title: 'Chakra UI',
    category: 'frontend-ui',
    description: 'Component Library',
    image: '/chakraui.png',
    link: 'https://chakra-ui.com/',
  },
  {
    title: 'Styled Components',
    category: 'frontend-ui',
    description: 'CSS-in-JS',
    image: '/styledcomponents.png',
    link: 'https://styled-components.com/',
  },
  // Backend
  {
    title: 'Node.js',
    category: 'backend-data',
    description: 'Runtime JavaScript',
    image: '/nodejs.png',
    link: 'https://nodejs.org/',
  },
  {
    title: 'NestJS',
    category: 'backend-data',
    description: 'Framework Node.js',
    image: '/nestjs.png',
    link: 'https://nestjs.com/',
  },
  {
    title: 'Fastify',
    category: 'backend-data',
    description: 'Web Framework',
    image: '/fastify.png',
    link: 'https://www.fastify.io/',
  },
  // Databases
  {
    title: 'PostgreSQL',
    category: 'backend-data',
    description: 'Banco Relacional',
    image: '/postgresql.png',
    link: 'https://www.postgresql.org/',
  },
  {
    title: 'MongoDB',
    category: 'backend-data',
    description: 'Banco NoSQL',
    image: '/mongodb.png',
    link: 'https://www.mongodb.com/',
  },
  {
    title: 'SQL Server',
    category: 'backend-data',
    description: 'Banco Relacional',
    image: '/sql-server.svg',
    link: 'https://learn.microsoft.com/en-us/sql/sql-server/what-is-sql-server?view=sql-server-ver17',
  },
  // DevOps
  {
    title: 'Docker',
    category: 'workflow-testing',
    description: 'Containerização',
    image: '/docker.png',
    link: 'https://www.docker.com/',
  },
  {
    title: 'Git',
    category: 'workflow-testing',
    description: 'Versionamento',
    image: '/git.png',
    link: 'https://git-scm.com/',
  },
  {
    title: 'GitHub',
    category: 'workflow-testing',
    description: 'Plataforma Git',
    image: '/github.png',
    link: 'https://github.com/',
  },
  // Testing
  {
    title: 'Jest',
    category: 'workflow-testing',
    description: 'Framework de Testes',
    image: '/jest.png',
    link: 'https://jestjs.io/',
  },
];
