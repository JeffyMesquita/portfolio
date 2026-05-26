import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { SectionProjectsPage } from '@/components/Projects/SectionProjectsPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Landing Pages',
  description: 'Landing pages publicadas no portfolio de Jeferson Mesquita.',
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
