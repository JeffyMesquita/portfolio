import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SectionProjectsPage } from '@/components/Projects/SectionProjectsPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projetos Pessoais',
  description: 'Projetos pessoais publicados no portfolio de Jeferson Mesquita.',
};

export default function PersonalProjectsPage() {
  return (
    <>
      <Navbar />
      <SectionProjectsPage section="personal" />
      <Footer />
    </>
  );
}
