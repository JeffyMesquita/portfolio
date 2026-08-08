import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Navbar } from '@/components/Navbar';
import { SERVICE_FAQS, SERVICE_OFFERINGS } from '@/constants/services';
import { getServicesPageJsonLd, SITE_DESCRIPTION } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';

const title = 'Criação de Sites, Landing Pages, Sistemas e Apps';
const description =
  'Desenvolvimento de sites, landing pages, sistemas web e aplicativos por Jeferson Mesquita, engenheiro de software em Bebedouro, SP.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/servicos' },
  openGraph: {
    title: `${title} | Jeferson Mesquita`,
    description,
    url: '/servicos',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Jeferson Mesquita`,
    description,
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={getServicesPageJsonLd()} />
      <Navbar />
      <main className="min-h-screen bg-[#131316] text-gray-100 antialiased">
        <section className="mx-auto w-10/12 max-w-6xl py-16 sm:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyber-cyan">
            Desenvolvimento de software em Bebedouro, SP e remoto
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Criação de sites, landing pages, sistemas web e aplicativos
          </h1>
          <p className="mt-8 max-w-4xl text-lg leading-relaxed text-gray-300 sm:text-xl">
            {SITE_DESCRIPTION} Atendo projetos de forma remota em todo o Brasil,
            desde a definição do escopo até a evolução da solução.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              className="inline-flex min-h-11 items-center rounded-sm bg-blue-700 px-5 py-3 font-bold text-white transition hover:bg-blue-600"
              href="/#contato"
            >
              Conversar sobre um projeto
            </Link>
            <Link
              className="inline-flex min-h-11 items-center rounded-sm border border-cyber-cyan/60 px-5 py-3 font-bold text-cyber-cyan transition hover:bg-cyber-cyan/10"
              href="/#projetos"
            >
              Ver projetos
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="servicos-oferecidos"
          className="border-y border-white/10 bg-white/[0.02]"
        >
          <div className="mx-auto w-10/12 max-w-6xl py-16 sm:py-20">
            <h2
              className="text-3xl font-bold sm:text-5xl"
              id="servicos-oferecidos"
            >
              Serviços de desenvolvimento
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-gray-300">
              Cada projeto parte do problema real, do público e do resultado
              esperado. A tecnologia é escolhida depois, conforme o contexto.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SERVICE_OFFERINGS.map((service, index) => (
                <article
                  className="rounded-lg border border-white/10 bg-gray-800/50 p-6"
                  key={service.title}
                >
                  <span className="text-xs font-bold text-blue-400">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-gray-300">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-10/12 max-w-6xl gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Experiência aplicada ao projeto
            </h2>
            <p className="mt-5 leading-relaxed text-gray-300">
              Minha atuação reúne frontend, backend, mobile e sustentação de
              sistemas. Trabalho com produtos modernos e também com evolução de
              software empresarial legado, análise de requisitos e performance.
            </p>
            <p className="mt-5 leading-relaxed text-gray-300">
              Entre as tecnologias utilizadas estão React, Next.js, TypeScript,
              Node.js, NestJS, React Native, Expo, C#, Delphi, PostgreSQL e SQL
              Server.
            </p>
          </div>
          <div className="rounded-lg border border-cyber-purple/40 bg-white/5 p-7">
            <h2 className="text-2xl font-bold">Trabalhos publicados</h2>
            <p className="mt-4 text-gray-300">
              Os estudos de caso mostram contexto, solução, funcionalidades e
              tecnologias usadas em cada entrega.
            </p>
            <ul className="mt-6 space-y-4">
              <li>
                <Link
                  className="font-bold text-cyber-cyan hover:underline"
                  href="/projects/landing"
                >
                  Sites institucionais e landing pages
                </Link>
              </li>
              <li>
                <Link
                  className="font-bold text-cyber-cyan hover:underline"
                  href="/projects/personal"
                >
                  Sistemas e projetos full stack
                </Link>
              </li>
              <li>
                <Link
                  className="font-bold text-cyber-cyan hover:underline"
                  href="/projects/tests"
                >
                  Testes técnicos e estudos
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="perguntas-frequentes"
          className="border-t border-white/10 bg-white/[0.02]"
        >
          <div className="mx-auto w-10/12 max-w-4xl py-16 sm:py-20">
            <h2
              className="text-3xl font-bold sm:text-5xl"
              id="perguntas-frequentes"
            >
              Perguntas frequentes
            </h2>
            <div className="mt-10 space-y-4">
              {SERVICE_FAQS.map((faq) => (
                <details
                  className="group rounded-lg border border-white/10 bg-gray-800/50 p-5 open:border-blue-500/40"
                  key={faq.question}
                >
                  <summary className="cursor-pointer font-semibold text-white marker:text-blue-400">
                    {faq.question}
                  </summary>
                  <p className="mt-4 leading-relaxed text-gray-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-10/12 max-w-4xl py-16 text-center sm:py-24">
          <h2 className="text-3xl font-bold sm:text-5xl">
            Tem um site, sistema ou aplicativo em mente?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-300">
            Conte o objetivo do projeto, para quem ele será criado e qual prazo
            você imagina. A partir disso, avaliamos o melhor caminho.
          </p>
          <Link
            className="mt-8 inline-flex min-h-11 items-center rounded-sm bg-blue-700 px-6 py-3 font-bold text-white transition hover:bg-blue-600"
            href="/#contato"
          >
            Entrar em contato
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
