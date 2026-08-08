import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionVariant } from '../SectionVariant';

export function About() {
  return (
    <motion.section
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <SectionVariant variant spaceY>
        <div className="projects about mx-auto mt-14 w-10/12 max-md:mt-12 max-sm:mt-8">
          <motion.h2
            id="sobre"
            className="mb-10 text-3xl font-bold md:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Sobre mim
          </motion.h2>
          <motion.div
            className="max-w-6xl space-y-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-balance text-lg sm:text-xl lg:text-2xl">
              Jeferson Mesquita é engenheiro de software em Bebedouro, São
              Paulo, com atuação profissional desde 2021 em desenvolvimento web,
              mobile, backend e evolução de sistemas.
            </p>
            <p className="text-balance text-lg text-gray-300 sm:text-xl">
              Atualmente trabalho na Sys House com Delphi 7/10, C# e SQL Server,
              desenvolvendo e sustentando soluções empresariais. Minha
              experiência também inclui React, Next.js, TypeScript, Node.js,
              React Native e Expo em produtos digitais e projetos full stack.
            </p>
            <p className="text-balance text-lg text-gray-300 sm:text-xl">
              Também desenvolvo{' '}
              <Link
                className="font-semibold text-blue-400 underline-offset-4 hover:underline"
                href="/servicos"
              >
                sites, landing pages, sistemas web e aplicativos
              </Link>{' '}
              para empresas e profissionais, com atendimento remoto no Brasil.
            </p>
          </motion.div>
        </div>
      </SectionVariant>
    </motion.section>
  );
}
