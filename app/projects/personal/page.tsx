import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SectionProjectsPage } from '@/components/Projects/SectionProjectsPage';
import type { Metadata } from 'next';

const description =
  'Sistemas, aplicações e projetos full stack desenvolvidos por Jeferson Mesquita.';

export const metadata: Metadata = {
  title: 'Projetos Pessoais',
  description,
  alternates: { canonical: '/projects/personal' },
  openGraph: {
    title: 'Projetos Pessoais | Jeferson Mesquita',
    description,
    url: '/projects/personal',
  },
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
