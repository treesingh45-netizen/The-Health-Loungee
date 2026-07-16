import { Hero } from '../components/home/Hero';
import { Trust } from '../components/home/Trust';
import { AboutPreview } from '../components/home/AboutPreview';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { Testimonials } from '../components/home/Testimonials';
import { Stats } from '../components/home/Stats';

export function Home() {
  return (
    <div className="w-full">
      <Hero />
      <Trust />
      <AboutPreview />
      <ServicesPreview />
      <Stats />
      <Testimonials />
    </div>
  );
}
