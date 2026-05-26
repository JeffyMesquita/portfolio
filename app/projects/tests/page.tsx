import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SectionProjectsPage } from '@/components/Projects/SectionProjectsPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Testes e Estudos',
  description:
    'Testes técnicos e estudos publicados no portfólio de Jeferson Mesquita.',
};

export default function TestsProjectsPage() {
  return (
    <>
      <Navbar />
      <SectionProjectsPage section="tests" />
      <Footer />
    </>
  );
}
