// src/components/utils/componentMap.ts
import Hero from '..//sections/Hero.astro';
import WinnerToast from '..//features/WinnerToast.astro';
import StickyBanner from '..//ui/StickyBanner.astro';
import GameCarousel from '../features/GameCarousel.astro';
import PaymentMethods from '../sections/PaymentMethods.astro';
import StatsSection from '../sections/StatsSection.astro';
import TestimonialsSection from '../sections/TestimonialsSection.astro';

export const componentMap = {
  hero: Hero,
  winnerToast: WinnerToast,
  gameCarousel: GameCarousel,
  stickyBanner: StickyBanner,
  paymentMethods: PaymentMethods,
  stats: StatsSection,
  testimonials: TestimonialsSection,
};