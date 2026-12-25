import { MouseEvent, useEffect, useRef, useState } from 'react';
import { contactInfo, identity, islands } from '../data/portfolio';
import {
  gsap,
  REFRESH_PRIORITY,
  ScrollTrigger,
  scrollToSection,
  useGSAP,
  VOYAGE_MEDIA,
} from '../lib/gsap';
import { PixelCompassRose } from './PixelArt';

const navLinks = [
  { id: 'home', label: 'Home', island: 'Windmill Village', href: '#home' },
  { id: 'about', label: 'About', island: 'Harbour Village', href: '#about' },
  { id: 'projects', label: 'Projects', island: 'Creation Archipelago', href: '#projects' },
  { id: 'skills', label: 'Skills', island: 'Training Grounds', href: '#skills' },
  { id: 'services', label: 'Services', island: 'The Shipyard', href: '#services' },
  { id: 'process', label: 'Process', island: 'Navigation Room', href: '#process' },
  { id: 'contact', label: 'Contact', island: 'Sunset Harbour', href: '#contact' },
];

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const segmentRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prevActiveRef = useRef('home');
  const prevScrolledRef = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      const segmentSetters = segmentRefs.current.map((el) =>
        el ? gsap.quickSetter(el, 'scaleX') : null
      );
      const needleSetter = needleRef.current
        ? gsap.quickSetter(needleRef.current, 'rotation', 'deg')
        : null;

      const updateActiveFromScroll = () => {
        const y = window.scrollY;
        const nextScrolled = y > 24;
        if (nextScrolled !== prevScrolledRef.current) {
          prevScrolledRef.current = nextScrolled;
          setScrolled(nextScrolled);
        }

        if (y < 120) {
          if (prevActiveRef.current !== 'home') {
            prevActiveRef.current = 'home';
            setActiveSection('home');
          }
          return;
        }

        const triggerLine = y + window.innerHeight * 0.34;
        let current = 'home';
        for (const island of islands) {
          const el = document.getElementById(island.id);
          if (el && el.getBoundingClientRect().top + y <= triggerLine) {
            current = island.id;
          }
        }
        if (current !== prevActiveRef.current) {
          prevActiveRef.current = current;
          setActiveSection(current);
        }
      };

      const reduced = window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches;

      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        refreshPriority: REFRESH_PRIORITY.NAVBAR,
        onUpdate: (self) => {
          updateActiveFromScroll();

          if (reduced) return;

          const p = self.progress;
          const totalSegments = segmentSetters.length;
          for (let i = 0; i < totalSegments; i++) {
            const setter = segmentSetters[i];
            if (!setter) continue;
            const segStart = i / totalSegments;
            const segSpan = 1 / totalSegments;
            const segProgress = Math.max(0, Math.min(1, (p - segStart) / segSpan));
            setter(segProgress);
          }

          if (needleSetter) {
            const velocityTilt = Math.max(-18, Math.min(18, self.getVelocity() * 0.008));
            needleSetter(p * 180 + velocityTilt);
          }
        },
      });

      updateActiveFromScroll();
      return () => st.kill();
    },
    { scope: headerRef }
  );

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(href);
  };

  const currentIsland = islands.find((i) => i.id === activeSection) ?? islands[0];

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 border-b-2 border-[#151B26] transition-colors duration-300 ${
          menuOpen
            ? 'z-50 bg-[#1B110A]'
            : scrolled
              ? 'z-40 bg-[#24160C]/95 shadow-[inset_0_2px_0_#7C4A27] backdrop-blur-sm'
              : 'z-40 bg-[#24160C]/90 shadow-[inset_0_2px_0_#7C4A27]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Left: Compass Home Emblem + Current Island Readout */}
          <div className="flex items-center gap-3">
            <a
              href="#home"
              aria-label="Return to Windmill Village Home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 text-[#F4EFE1] transition-colors hover:text-[#F4C152]"
            >
              <PixelCompassRose className="h-6 w-6" needleRef={needleRef} />
            </a>

            <span className="border border-[#A96B3E]/60 bg-[#3D2312] px-2.5 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#F4C152] sm:text-xs">
              {currentIsland.islandName}
            </span>
          </div>

          {/* Center/Right: Progressive Dotted Nautical Route Navigation (lg+) */}
          <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              return (
                <div key={link.id} className="flex items-center">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`group flex items-center gap-2 px-2.5 py-1.5 font-pixel text-xs uppercase tracking-wide transition-colors xl:text-sm ${
                      isActive
                        ? 'text-[#F4C152]'
                        : 'text-[#E8D8B2]/85 hover:text-[#F4EFE1]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 border border-[#151B26] transition-colors ${
                        isActive
                          ? 'bg-[#C94232]'
                          : 'bg-[#7C4A27] group-hover:bg-[#F4C152]'
                      }`}
                    />
                    <span>{link.label}</span>
                  </a>
                  {index < navLinks.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="relative mx-1 inline-block h-[2px] w-4 overflow-hidden xl:w-5"
                    >
                      <span className="absolute inset-0 border-t-2 border-dashed border-[#A96B3E]/40" />
                      <span
                        ref={(el) => {
                          segmentRefs.current[index] = el;
                        }}
                        className="absolute inset-0 origin-left bg-[#F4C152]"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </span>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Chart Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation chart' : 'Open navigation chart'}
              aria-expanded={menuOpen}
              className="relative z-50 inline-flex h-10 items-center gap-2.5 border-2 border-[#A96B3E] bg-[#3D2312] px-3 font-pixel text-[11px] uppercase text-[#F4EFE1]"
            >
              <span>{menuOpen ? 'Close' : 'Chart'}</span>
              <span className="relative flex h-3 w-4 flex-col justify-between">
                <span
                  className={`block h-[2px] w-full bg-[#F4EFE1] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    menuOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[2px] w-full bg-[#F4EFE1] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    menuOpen ? '-translate-y-[5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen 16-Bit Grand Line Sea Chart Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#0F1B2B] px-6 pt-24 pb-10 text-[#F4EFE1] transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-[#F4EFE1]/15 pb-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A5B4C7]">
          <span>Grand Line Route</span>
          <span className="inline-flex items-center gap-2 text-[#F4EFE1]">
            <span className="h-2 w-2 bg-[#459E72]" />
            {identity.availability}
          </span>
        </div>

        <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2 py-4">
          {islands.map((island, index) => {
            const isActive = activeSection === island.id;
            return (
              <a
                key={island.id}
                href={island.href}
                onClick={(e) => handleNavClick(e, island.href)}
                className={`flex items-center justify-between border-b border-[#F4EFE1]/12 py-3 transition-colors ${
                  isActive ? 'text-[#F4C152]' : 'text-[#F4EFE1]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 border border-[#151B26] ${
                      isActive ? 'bg-[#C94232]' : 'bg-[#7C4A27]'
                    }`}
                  />
                  <div>
                    <div className="font-pixel text-base sm:text-lg">{island.sectionLabel}</div>
                    <div className="font-mono-tech text-[11px] text-[#A5B4C7]">
                      {island.islandName}
                    </div>
                  </div>
                </div>
                <span className="font-pixel text-xs text-[#E6A835]">0{index}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col gap-1.5 border-t-2 border-[#F4EFE1]/15 pt-4 font-mono-tech text-xs text-[#A5B4C7]">
          <span>{identity.location}</span>
          <span className="text-[#F4EFE1]">{contactInfo.email}</span>
        </div>
      </div>
    </>
  );
}
