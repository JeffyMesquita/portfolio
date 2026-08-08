import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SectionProjectsPage } from '@/components/Projects/SectionProjectsPage';
import type { Metadata } from 'next';

const description =
  'Testes técnicos e estudos publicados no portfólio de Jeferson Mesquita.';

export const metadata: Metadata = {
  title: 'Testes e Estudos',
  description,
  alternates: { canonical: '/projects/tests' },
  openGraph: {
    title: 'Testes e Estudos | Jeferson Mesquita',
    description,
    url: '/projects/tests',
  },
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
