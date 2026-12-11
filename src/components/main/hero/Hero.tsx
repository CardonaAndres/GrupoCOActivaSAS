import { HERO_SLIDES } from '@/data';
import { HeroCarousel } from './HeroCarousel';

export const Hero = () => {
  return (
    <section aria-label="Hero principal" className="pt-18">
      <HeroCarousel slides={HERO_SLIDES} interval={6000} />
    </section>
  );
};