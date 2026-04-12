import { ProjectType } from '.';

export const TESTS_AND_STUDIES: ProjectType[] = [
  {
    slug: 'teste-frontend-imobpower',
    section: 'tests',
    title: 'Test Frontend - ImobPower',
    subtitle: 'Um teste de frontend - ReactJS',
    stack: '@FRONTEND',
    description:
      "Este projeto foi desenvolvido para um teste de frontend, onde o objetivo era criar uma aplicação que consumisse uma API e exibisse os dados em uma de Pokémon's, que proporcionou a minha vaga na empresa ImobPower.",
    problem:
      'O desafio técnico exigia consumo de API, listagem com boa UX e código organizado — em prazo limitado e com critérios claros de avaliação.',
    solution: {
      description:
        'Aplicação React consumindo API pública, com listagem, detalhes e estados de carregamento/erro.',
      features: [
        'Integração com API REST e tratamento de loading.',
        'Interface focada em usabilidade e responsividade.',
        'Código componentizado e fácil de evoluir.',
      ],
      previewImage: '/pokedex.png',
    },
    image: '/pokedex.png',
    deploy: 'https://teste-frontend-imobpower.vercel.app/',
    repository: {
      type: '@PUBLIC',
      link: 'https://github.com/JeffyMesquita/teste-frontend-imobpower/tree/main/pokedex',
    },
    tags: ['React', 'Next.js', 'TypeScript', 'Vercel'],
  },
  {
    slug: 'teste-frontend-plin',
    section: 'tests',
    title: 'Test Frontend - Plin',
    subtitle: 'Um teste de frontend - ReactJS e NextJS',
    stack: '@FRONTEND',
    description:
      'Este projeto foi desenvolvido para um teste de frontend, onde o objetivo era criar uma aplicação que consumisse uma Api de clima, Api pra consulta de CEP e um formulário, Fiz este teste para empresa Plin.',
    problem:
      'O teste pedia integração com múltiplas APIs externas (clima, CEP) e um fluxo de formulário coerente, demonstrando domínio de estado assíncrono e validação.',
    solution: {
      description:
        'SPA/Next com páginas para clima, busca por CEP e formulário validado.',
      features: [
        'Consumo de APIs de terceiros com tratamento de erros.',
        'Formulário com validação e feedback ao usuário.',
        'Layout responsivo e código alinhado ao escopo do teste.',
      ],
      previewImage: '/plin.png',
    },
    image: '/plin.png',
    deploy: 'https://frontend-test.jeffymesquita.dev/weather',
    repository: {
      type: '@PUBLIC',
      link: 'https://github.com/JeffyMesquita/frontend-test',
    },
    tags: ['React', 'Next.js', 'TypeScript', 'Vercel'],
  },
];
