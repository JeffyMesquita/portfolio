'use client';

import { HomeProjectSection } from '@/components/Projects/HomeProjectSection';
import { useSectionedProjects } from '@/hooks/useProjects';
import { PROJECT_SECTIONS } from '@/lib/projects';
import { motion } from 'framer-motion';
import { SectionVariant } from './SectionVariant';

export function Projects() {
  const { data, isError, isLoading } = useSectionedProjects(3);

  return (
    <SectionVariant spaceY>
      <motion.div
        className="projects relative mx-auto mt-14 w-10/12 max-md:mt-12 max-sm:mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="projects-hub-surface rounded-sm px-2 py-10 sm:px-4 sm:py-14">
          <div className="relative mb-16 md:mb-20">
            <div
              className="absolute -left-6 top-0 hidden h-full w-1 bg-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.8)] sm:-left-10 sm:block"
              aria-hidden
            />
            <motion.h1
              className="mb-6 text-5xl font-black uppercase italic tracking-tighter md:text-7xl lg:text-8xl"
              id="projetos"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="text-white">Projects</span>{' '}
              <span className="text-cyber-cyan glitch-text-cyan">Hub</span>
            </motion.h1>
            <motion.p
              className="max-w-3xl border-l-4 border-cyber-purple bg-white/5 py-2 pl-6 text-lg font-medium text-text-muted-dark backdrop-blur-sm md:text-xl"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              Projetos fullstack e frontend — de iniciativa própria a landing
              pages e estudos técnicos. Abra cada card para ver contexto,
              solução e stack.
            </motion.p>
          </div>
        </div>

        {PROJECT_SECTIONS.map((section) => (
          <HomeProjectSection
            key={section}
            isError={isError}
            isLoading={isLoading}
            projects={data?.[section].data ?? []}
            section={section}
          />
        ))}
      </motion.div>
    </SectionVariant>
  );
}

export default Projects;
