import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { ProjectItem, projects } from '../data/portfolio';
import { gsap, scrollToSection, VOYAGE_MEDIA } from '../lib/gsap';
import { ProjectMockup } from './ProjectMockup';

interface ProjectDetailDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailDrawer({ project, onClose }: ProjectDetailDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog, keep it there, and hand it back on close
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;

      const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panelRef.current.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const reduced = window.matchMedia(VOYAGE_MEDIA.reducedMotion).matches;
    if (!reduced) {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power2.out', clearProps: 'opacity' }
        );
      }
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { x: 56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [project, onClose]);

  if (!project) return null;

  const totalCountLabel = `0${projects.length}`;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A1320]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="relative h-full w-full max-w-2xl overflow-y-auto overscroll-contain border-l-2 border-[#F4EFE1]/20 bg-[#0F1B2B] p-6 text-[#F4EFE1] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[#F4EFE1]/15 pb-5">
          <div className="flex items-center gap-3 font-pixel text-xs uppercase">
            <span className="text-[#E6A835]">
              {project.number} / {totalCountLabel}
            </span>
            <span className="border border-[#F4EFE1]/20 px-2.5 py-0.5 font-mono-tech text-xs text-[#A5B4C7]">
              {project.badge}
            </span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#F4EFE1]/25 text-[#F4EFE1] transition-colors hover:border-[#C94232] hover:bg-[#C94232]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 h-60 sm:h-72">
          <ProjectMockup type={project.mockupType} />
        </div>

        <div className="mt-8">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A5B4C7]">
            {project.category}
          </div>
          <h3
            id="project-drawer-title"
            className="mt-2 text-2xl font-bold leading-snug text-[#F4EFE1] sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#A5B4C7]">
            {project.description}
          </p>
        </div>

        <div className="mt-8 border-t border-[#F4EFE1]/12 pt-6">
          <div className="font-pixel text-xs uppercase tracking-wider text-[#E6A835]">
            Role &amp; Contribution
          </div>
          <div className="mt-1.5 text-sm font-semibold text-[#F4EFE1]">{project.role}</div>

          <ul className="mt-4 space-y-2.5">
            {project.contribution.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#A5B4C7]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E6A835]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-[#F4EFE1]/12 pt-6">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A5B4C7]">
            Technology Stack
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#F4EFE1]/18 bg-[#16263B] px-3 py-1 font-mono-tech text-xs text-[#F4EFE1]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4EFE1]/12 pt-6">
          <p className="font-mono-tech text-xs text-[#A5B4C7]">{project.demoNote}</p>

          <div className="flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[#A96B3E] bg-[#16263B] px-4 py-2.5 font-pixel text-xs uppercase text-[#F4C152] transition-colors hover:border-[#F4C152] hover:text-[#F4EFE1]"
              >
                <span>View code on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                window.setTimeout(() => {
                  scrollToSection('#contact');
                }, 40);
              }}
              className="inline-flex items-center gap-2 border-2 border-[#F4EFE1] bg-[#B23627] px-5 py-2.5 font-pixel text-xs uppercase text-[#F4EFE1] transition-colors hover:bg-[#b23627]"
            >
              <span>Discuss a similar project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
