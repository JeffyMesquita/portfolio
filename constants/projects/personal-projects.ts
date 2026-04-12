import { ProjectType } from '.';

export const PERSONAL_PROJECTS: ProjectType[] = [
  {
    slug: 'portfolio',
    section: 'personal',
    title: 'Portfolio',
    subtitle: 'Meu portfólio pessoal',
    stack: '@FRONTEND',
    description:
      'Este é o meu portfólio pessoal, onde compartilho meus projetos e experiências. \n\nDesenvolvido com ReactJS, TypeScript e Next.js. \n\nHospedado na Vercel.',
    problem:
      'Centralizar em um só lugar a apresentação profissional, projetos e formas de contato sem depender apenas de redes sociais ou PDFs estáticos. Era preciso um espaço rápido, acessível e fácil de atualizar.',
    solution: {
      description:
        'Um site estático com foco em performance, SEO e experiência de leitura clara em modo escuro.',
      features: [
        'Seções modulares (sobre, projetos, contato) com navegação suave.',
        'Stack moderna com React e Next.js para manutenção simples.',
        'Deploy contínuo na Vercel com preview em cada alteração.',
      ],
      previewImage: '/portfolio.png',
    },
    image: '/portfolio.png',
    deploy: 'https://jeffymesquita.dev',
    repository: {
      type: '@PUBLIC',
      link: 'https://github.com/JeffyMesquita/portfolio',
    },
    tags: ['React', 'Next.js', 'TypeScript', 'Vercel'],
  },
  {
    slug: 'amigo-secreto',
    section: 'personal',
    title: 'Amigo Secreto',
    subtitle: 'Um sorteador de amigo secreto',
    stack: '@FULLSTACK',
    description:
      'Este projeto foi desenvolvido devido a `dor` de acontecer sorteios de amigo secreto e sempre ter que fazer manualmente, então criei este projeto para facilitar a vida de quem precisa fazer sorteios de amigo secreto.',
    problem:
      'Sorteios manuais de amigo secreto costumam ser caóticos: papéis perdidos, pessoas tirando a si mesmas e dificuldade de reunir todos no mesmo momento.',
    solution: {
      description:
        'Automatizar o sorteio de forma justa e digital, com entrega segura dos resultados.',
      features: [
        'Cadastro fácil de participantes com nome e e-mail.',
        'Sorteio automático garantindo que ninguém tire a si mesmo.',
        'Envio seguro dos resultados diretamente para o e-mail de cada participante.',
        'Interface intuitiva e responsiva para celular e desktop.',
      ],
      previewImage: '/amigo-secreto.png',
    },
    image: '/amigo-secreto.png',
    logo: '/amigo-secreto.png',
    deploy: 'https://amigosecreto.jeffymesquita.dev',
    repository: {
      type: '@PUBLIC',
      link: 'https://github.com/JeffyMesquita/amigo-secreto',
    },
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Vercel',
      'Redis',
      'Serverless',
      'React Query',
      'Shadcn/UI',
      'Tailwind CSS',
    ],
  },
  {
    slug: 'financetrack',
    section: 'personal',
    title: 'FinanceTrack',
    subtitle: 'Um sistema de controle de finanças',
    stack: '@FULLSTACK',
    description:
      'Este projeto foi desenvolvido devido a `dor` de gerenciar minhas finanças e sempre ter que fazer manualmente, então criei este projeto para facilitar a vida de quem precisa gerenciar suas finanças.',
    problem:
      'Controlar receitas e despesas em planilhas ou apps genéricos é trabalhoso e pouco adaptado ao fluxo real do dia a dia, com risco de dados espalhados e pouca visão consolidada.',
    solution: {
      description:
        'Uma aplicação web focada em organização financeira pessoal com autenticação e persistência segura.',
      features: [
        'Cadastro e login com fluxo seguro.',
        'Registro e categorização de movimentações.',
        'Interface responsiva com componentes consistentes (Shadcn/UI).',
        'Integração com backend (Supabase) e validação com Zod.',
      ],
      previewImage: '/financeTrack.png',
    },
    image: '/financeTrack.png',
    deploy:
      'https://financetrack.jeffymesquita.dev/login?ref=5b2ee7d6-63ee-4d84-9e01-6aacb85ef2b4',
    repository: {
      type: '@PRIVATE',
      link: null,
    },
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Vercel',
      'Tailwind CSS',
      'Shadcn/UI',
      'Resend',
      'React Hook Form',
      'Responsivo',
      'SEO',
      'PostgreSQL',
      'Supabase',
      'Zod',
      'Zustand',
      'React Hook Form',
    ],
  },
];
