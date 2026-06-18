import { Hero } from '@/components/sections/Hero';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { Impact } from '@/components/sections/Impact';
import { Testimonials } from '@/components/sections/Testimonials';
import { Team } from '@/components/sections/Team';
import { CTA } from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Services />
      <Process />
      <Impact />
      <Testimonials />
      <Team />
      <CTA />
    </>
  );
}
