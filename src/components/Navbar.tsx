import { useEffect, useState } from 'react';
import { contactInfo, identity, islands } from '../data/portfolio';
import { PixelCompassRose } from './PixelArt';

const navLinks = [
  { id: 'home', label: 'Home', island: 'Windmill Village', href: '#home' },
  { id: 'about', label: 'About', island: 'Harbour Village', href: '#about' },
  { id: 'projects', label: 'Projects', island: 'Creation Archipelago', href: '#projects' },
  { id: 'skills', label: 'Skills', island: 'Training Grounds', href: '#skills' },
  { id: 'services', label: 'Services', island: 'The Shipyard', href: '#services' },
  { id: 'contact', label: 'Contact', island: 'Sunset Harbour', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 120) {
        setActiveSection('home');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = islands
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActiveSection('home');
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -54% 0px', threshold: 0.01 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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

  const currentIsland = islands.find((i) => i.id === activeSection) ?? islands[0];

  return (
    <>
      <header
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
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-[#F4EFE1] transition-colors hover:text-[#F4C152]"
            >
              <PixelCompassRose className="h-6 w-6" />
            </a>

            <span className="border border-[#A96B3E]/60 bg-[#3D2312] px-2.5 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#F4C152] sm:text-xs">
              {currentIsland.islandName}
            </span>
          </div>

          {/* Center/Right: Dotted Nautical Route Navigation (lg+) */}
          <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
            {navLinks.map((link, index) => {
              const isActive =
                activeSection === link.id ||
                (activeSection === 'process' && link.id === 'services');
              return (
                <div key={link.id} className="flex items-center">
                  <a
                    href={link.href}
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
                      className="mx-1 w-4 border-t-2 border-dashed border-[#A96B3E]/45 xl:w-5"
                    />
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
                onClick={() => setMenuOpen(false)}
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
