import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SectionProjectsPage } from '@/components/Projects/SectionProjectsPage';
import type { Metadata } from 'next';

const description =
  'Sites institucionais e landing pages desenvolvidos por Jeferson Mesquita para empresas e profissionais.';

export const metadata: Metadata = {
  title: 'Landing Pages',
  description,
  alternates: { canonical: '/projects/landing' },
  openGraph: {
    title: 'Landing Pages | Jeferson Mesquita',
    description,
    url: '/projects/landing',
  },
};

export default function LandingProjectsPage() {
  return (
    <>
      <Navbar />
      <SectionProjectsPage section="landing" />
      <Footer />
    </>
  );
}
