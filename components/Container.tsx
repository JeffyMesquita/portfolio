import Image from 'next/image';
import { AiOutlineGithub, AiOutlineLinkedin } from 'react-icons/ai';
import { GrInstagram } from 'react-icons/gr';
import { motion } from 'framer-motion';
import { ResumeDownloadControls } from './ResumeDownloadControls';
import { SectionVariant } from './SectionVariant';
import { TechParticles } from './TechParticles';

export function Container() {
  return (
    <SectionVariant spaceY>
      <section className="whoiam relative mx-auto w-10/12 overflow-hidden pt-4 lg:pt-16">
        <TechParticles />
        <motion.div
          className="flex flex-col items-center justify-between md:flex-row-reverse"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-end justify-end max-md:pt-4">
            <Image
              className="drop-shadow-[0_10px_8px_rgba(63, 4, 111, 0.4)] h-48 w-48 rounded-full shadow-2xl shadow-blue-950 ring-2 ring-blue-800 sm:h-64 sm:w-64 md:h-80 md:w-80 lg:h-96 lg:w-96"
              width={384}
              height={384}
              src="/me.png"
              alt="Jeferson Mesquita, engenheiro de software"
              priority
              sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
            />
          </div>
          <motion.div
            className="relative z-10 mt-5 w-full p-2 pl-0 sm:mt-20 sm:p-4 md:w-auto"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="invisible -mt-8 block h-0.5" id="quemsou">
              Quem sou?
            </span>
            <motion.p
              className="mt-8 text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Olá!
            </motion.p>
            <motion.h1
              className="mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <span className="block text-lg sm:text-xl">Meu nome é</span>
              <strong className="block text-3xl text-blue-700 sm:text-4xl lg:text-5xl">
                Jeferson Mesquita
              </strong>
              <span className="mt-2 block text-xl sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl">
                Engenheiro de Software Full Stack
              </span>
            </motion.h1>
            <motion.p
              className="mt-4 max-w-2xl text-base text-gray-300 sm:text-xl md:text-base lg:pt-2 lg:text-xl xl:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              Crio sites, landing pages, sistemas web e aplicativos, além de
              evoluir soluções de software existentes.
            </motion.p>
            <motion.div
              className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center md:mt-14"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <ul className="flex items-center space-x-2 sm:space-x-5">
                <li>
                  <a
                    href="https://github.com/JeffyMesquita"
                    className="opacity-75 transition duration-150 ease-in hover:text-blue-600 hover:opacity-100"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub de Jeferson Mesquita"
                  >
                    <AiOutlineGithub size={24} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/jeffymesquita/"
                    className="opacity-75 transition duration-150 ease-in hover:text-blue-600 hover:opacity-100"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn de Jeferson Mesquita"
                  >
                    <AiOutlineLinkedin size={24} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/jeferson.mesquita/"
                    className="opacity-75 transition duration-150 ease-in hover:text-blue-600 hover:opacity-100"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram de Jeferson Mesquita"
                  >
                    <GrInstagram size={24} />
                  </a>
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <a
                  href="mailto:je_2742@hotmail.com"
                  className="whitespace-nowrap rounded-2xl border-[0.5px] border-blue-700 bg-blue-950/60 px-3 py-[5px] text-sm transition duration-150 ease-in hover:bg-blue-700 hover:text-white sm:px-4 sm:text-base"
                >
                  E-mail
                </a>
                <ResumeDownloadControls />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </SectionVariant>
  );
}
