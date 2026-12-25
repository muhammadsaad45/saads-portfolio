import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Observer, useGSAP);

export const VOYAGE_MEDIA = {
  desktopMotion: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobileMotion: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  anyMotion: '(prefers-reduced-motion: no-preference)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const;

export const REFRESH_PRIORITY = {
  HERO: 70,
  OPENING_SHIP: 65,
  EAST_BLUE: 60,
  ABOUT: 50,
  PROJECTS: 45,
  OUTPOSTS: 38,
  SKILLS: 30,
  SERVICES: 25,
  PROCESS: 20,
  CONTACT: 15,
  PASSAGE: 0,
  NAVBAR: -10,
} as const;

/**
 * Smoothly scrolls to a section anchor using GSAP ScrollToPlugin so ScrollTrigger
 * pin spacers are respected cleanly, with instant fallback for reduced motion.
 */
export function scrollToSection(href: string, offsetY = 62): void {
  const id = href.replace(/^#/, '');
  const target = document.getElementById(id);
  if (!target) return;

  const reduced = window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches;
  if (reduced) {
    const top = target.getBoundingClientRect().top + window.scrollY - offsetY;
    window.scrollTo(0, Math.max(0, top));
    return;
  }

  gsap.to(window, {
    duration: 0.95,
    scrollTo: { y: target, offsetY, autoKill: true },
    ease: 'power3.inOut',
  });
}

export { gsap, Observer, ScrollTrigger, useGSAP };
