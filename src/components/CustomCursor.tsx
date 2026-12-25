import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [visible, setVisible] = useState(false);

  const lastLabelRef = useRef<string | null>(null);
  const lastDarkRef = useRef(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion || !cursorRef.current) return;

    const el = cursorRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, scaleX: 1, scaleY: 1 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.16, ease: 'power3.out' });
    const sxTo = gsap.quickTo(el, 'scaleX', { duration: 0.22, ease: 'power2.out' });
    const syTo = gsap.quickTo(el, 'scaleY', { duration: 0.22, ease: 'power2.out' });

    let prevX = 0;
    let prevY = 0;
    let hasPrev = false;
    let decayTimer: number | undefined;

    const onMove = (e: PointerEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      xTo(e.clientX);
      yTo(e.clientY);

      if (hasPrev) {
        const dx = Math.abs(e.clientX - prevX);
        const dy = Math.abs(e.clientY - prevY);
        const stretchX = Math.min(1.12, Math.max(0.9, 1 + (dx - dy) * 0.004));
        const stretchY = Math.min(1.12, Math.max(0.9, 1 + (dy - dx) * 0.004));
        sxTo(stretchX);
        syTo(stretchY);
      }
      prevX = e.clientX;
      prevY = e.clientY;
      hasPrev = true;

      window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => {
        sxTo(1);
        syTo(1);
      }, 120);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = tagged?.dataset.cursor || null;
      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setLabel(nextLabel);
      }

      const darkSurface = Boolean(
        target?.closest('#projects, #process, #contact, [data-cursor-theme="dark"]')
      );
      if (darkSurface !== lastDarkRef.current) {
        lastDarkRef.current = darkSurface;
        setIsDark(darkSurface);
      }
    };

    const onLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      sxTo(1);
      syTo(1);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.clearTimeout(decayTimer);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden transition-opacity duration-150 md:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {label ? (
        <div className="border-2 border-[#151B26] bg-[#E6A835] px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-[#151B26]">
          {label}
        </div>
      ) : (
        <div
          className={`h-3.5 w-3.5 border-2 transition-colors duration-200 ${
            isDark
              ? 'border-[#F4C152] bg-[#F4C152]/20'
              : 'border-[#151B26] bg-[#C94232]/25'
          }`}
        />
      )}
    </div>
  );
}
