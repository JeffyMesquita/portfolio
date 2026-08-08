'use client';

import { Contact } from '@/components';
import { About } from '@/components/About/About';
import { Container } from '@/components/Container';
import { Education } from '@/components/Education/Education';
import { Expertise } from '@/components/Expertise';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Navbar } from '@/components/Navbar';
import { ProfessionalExperience } from '@/components/ProfessionalExperience';
import Projects from '@/components/Projects';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Services } from '@/components/Services';
import { Skills } from '@/components/Skills/Skills';
import { Tools } from '@/components/Tools';
import { getProfilePageJsonLd } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <JsonLd data={getProfilePageJsonLd()} />
      <main className="h-full w-full">
        <Navbar />
        <Container />
        <About />
        <Education />
        <Expertise />
        <ProfessionalExperience />
        <Skills />
        <Services />
        <Tools />
        <Projects />
        <Contact />
        <Footer />
      </main>
      <ScrollToTop />
    </>
  );
}
