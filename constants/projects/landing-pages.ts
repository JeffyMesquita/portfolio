import { ProjectType } from '.';

export const LANDING_PAGES: ProjectType[] = [
  {
    slug: 'ketteryn-ribeiro-advogada',
    section: 'landing',
    title: 'Ketteryn Ribeiro - Advogada',
    subtitle: 'Site institucional para advogada',
    stack: '@FRONTEND',
    description:
      'Site institucional desenvolvido para a advogada Ketteryn Ribeiro, com o objetivo de apresentar seus serviços e informações de contato. \n\nDesenvolvido com ReactJS, TypeScript e Next.js. \n\nHospedado na Vercel.',
    problem:
      'Profissionais autônomos precisam de presença digital confiável para transmitir credibilidade, áreas de atuação e canais de contato — sem depender só de redes sociais.',
    solution: {
      description:
        'Landing institucional rápida, acessível e alinhada à identidade da cliente.',
      features: [
        'Estrutura clara de serviços e informações de contato.',
        'Formulários com validação e envio de e-mail (Resend + React Hook Form).',
        'SEO e performance com Next.js e hospedagem na Vercel.',
      ],
      previewImage: '/ketteryn-ribeiro.png',
    },
    image: '/ketteryn-ribeiro.png',
    deploy: 'https://ketterynribeiro.adv.br',
    repository: {
      type: '@PRIVATE',
      link: null,
    },
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Vercel',
      'UI/UX Design',
      'Tailwind CSS',
      'Shadcn/UI',
      'Resend',
      'React Hook Form',
      'Responsivo',
      'SEO',
    ],
  },
  {
    slug: 'lucas-garcia-nutricionista',
    section: 'landing',
    title: 'Lucas Garcia',
    subtitle: 'Site institucional para Nutricionista',
    stack: '@FRONTEND',
    description:
      'Site institucional desenvolvido para a nutricionista Lucas Garcia, com o objetivo de apresentar seus serviços e informações de contato. \n\nDesenvolvido com ReactJS, TypeScript e Next.js. \n\nHospedado na Vercel.',
    problem:
      'Pacientes e leads precisam encontrar serviços, valores e contato de forma simples; o site anterior ou ausência de página dedicada reduzia conversão e confiança.',
    solution: {
      description:
        'Site one-page / multi-seção com foco em conversão e contato direto.',
      features: [
        'Apresentação de serviços e diferenciais.',
        'Formulário de contato integrado.',
        'Design responsivo e boa performance em mobile.',
      ],
      previewImage: '/lucasgarcia.png',
    },
    image: '/lucasgarcia.png',
    deploy: 'https://lucas-garcia-lp.vercel.app',
    repository: {
      type: '@PRIVATE',
      link: null,
    },
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Vercel',
      'UI/UX Design',
      'Tailwind CSS',
      'Shadcn/UI',
      'Resend',
      'React Hook Form',
      'Responsivo',
      'SEO',
    ],
  },
];
