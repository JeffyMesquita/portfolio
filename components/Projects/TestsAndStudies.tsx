import { CompactProjectCard, type NeonAccent } from '@/components/CompactProjectCard';
import { TESTS_AND_STUDIES } from '@/constants/projects/tests-and-studies';
import { motion } from 'framer-motion';

const ACCENTS: NeonAccent[] = ['cyan', 'purple', 'pink'];
const STAGGER = ['lg:mt-0', 'lg:mt-12', 'lg:mt-6'];

export function TestsAndStudies() {
  return (
    <motion.section
      id="testes-e-estudos"
      className="mb-16 scroll-mt-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.h2
        className="mb-8 text-2xl font-bold md:text-3xl lg:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Testes e Estudos
      </motion.h2>
      <motion.p
        className="mb-10 text-neutral-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Projetos desenvolvidos para testes técnicos e estudos de novas
        tecnologias, demonstrando capacidade de adaptação e aprendizado.
      </motion.p>
      <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 lg:grid-cols-3">
        {TESTS_AND_STUDIES.map((project, index) => (
          <CompactProjectCard
            key={project.slug}
            slug={project.slug}
            title={project.title}
            subtitle={project.subtitle}
            image={project.image}
            tags={project.tags as string[]}
            repositoryType={project.repository.type}
            repositoryLink={
              project.repository.type === '@PUBLIC'
                ? project.repository.link
                : null
            }
            deployLink={project.deploy}
            accent={ACCENTS[index % 3]}
            staggerClass={STAGGER[index % 3]}
            cardIndex={index}
          />
        ))}
      </div>
    </motion.section>
  );
}
