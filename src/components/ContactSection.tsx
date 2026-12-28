import { FormEvent, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Loader2 } from 'lucide-react';
import { contactContent, contactInfo, identity } from '../data/portfolio';
import { gsap, REFRESH_PRIORITY, scrollToSection, useGSAP, VOYAGE_MEDIA } from '../lib/gsap';
import { MagneticButton } from './MagneticButton';
import { WoodenSignboard } from './PixelArt';
import { SunsetHarbourScene } from './PixelScenes';

type FormStatus = 'idle' | 'submitting' | 'sent' | 'fallback' | 'error';

export function ContactSection() {
  const footerRef = useRef<HTMLElement>(null);
  const sunRef = useRef<SVGGElement>(null);
  const cloudsRef = useRef<SVGGElement>(null);
  const reflectionsRef = useRef<SVGGElement>(null);
  const shipRef = useRef<SVGGElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Business Website');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(contactInfo.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  // With no form endpoint configured, the visitor sends the finished message themselves
  const inquirySubject = `${projectType} inquiry from ${name.trim()}`;
  const inquiryBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\nProject type: ${projectType}\n\n${message.trim()}`;
  const whatsappInquiryHref = `${contactInfo.whatsappHref}?text=${encodeURIComponent(inquiryBody)}`;
  const emailInquiryHref = `mailto:${contactInfo.email}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`;

  const handleCopyInquiry = () => {
    const formatted = `To: ${contactInfo.email}\nSubject: [${projectType}] Inquiry from ${name.trim() || 'Website Visitor'}\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nProject Type: ${projectType}\n\n${message.trim()}`;
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setCopiedInquiry(true);
    window.setTimeout(() => setCopiedInquiry(false), 2600);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback(
        'Please enter your name, email address, and a brief note about your project.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setFeedback('Please provide a valid email address.');
      return;
    }

    if (contactEndpoint) {
      setStatus('submitting');
      setFeedback(null);
      try {
        const res = await fetch(contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            projectType,
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Submission request failed');
        }
        setStatus('sent');
        setFeedback('Your message has been sent. Thank you for getting in touch.');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedback(
          'Your message could not be sent. Please try again, or use the email or WhatsApp details on this page.'
        );
      }
      return;
    }

    setStatus('fallback');
    setFeedback(
      'Your message is ready but has not been sent yet. Choose how to send it:'
    );
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(VOYAGE_MEDIA.anyMotion, () => {
        const footer = footerRef.current;
        if (!footer) return;

        // Scrubbed Sunset Harbour Arrival
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: 'top 92%',
            end: 'top 25%',
            scrub: 0.55,
            refreshPriority: REFRESH_PRIORITY.CONTACT,
            invalidateOnRefresh: true,
          },
        });

        if (sunRef.current) {
          tl.fromTo(sunRef.current, { y: -16 }, { y: 0, ease: 'none' }, 0);
        }
        if (cloudsRef.current) {
          tl.fromTo(cloudsRef.current, { x: -16 }, { x: 12, ease: 'none' }, 0);
        }
        if (reflectionsRef.current) {
          tl.fromTo(
            reflectionsRef.current,
            { scaleX: 0.84, opacity: 0.48, transformOrigin: '50% 50%' },
            { scaleX: 1, opacity: 0.85, ease: 'none' },
            0
          );
        }
        if (shipRef.current) {
          tl.fromTo(shipRef.current, { x: -34 }, { x: 0, ease: 'power1.out' }, 0);
        }

        // Reversible Editorial Reveals
        gsap.from('.contact-left-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footer,
            start: 'top 74%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.CONTACT,
          },
        });

        gsap.from('.contact-channel-item', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.contact-channels-list',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.CONTACT,
          },
        });

        gsap.from('.contact-form-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footer,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
            refreshPriority: REFRESH_PRIORITY.CONTACT,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  return (
    <footer id="contact" ref={footerRef} className="relative bg-[#1A1626] text-[#F4EFE1]">
      {/* Final Island Sunset Harbour Panorama */}
      <SunsetHarbourScene
        sunRef={sunRef}
        cloudsRef={cloudsRef}
        reflectionsRef={reflectionsRef}
        shipRef={shipRef}
      />

      <div className="mx-auto max-w-7xl px-6 pt-14 pb-12 sm:px-10 sm:pt-18">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Sunset Harbour Headline & Direct Channels */}
          <div className="contact-left-reveal lg:col-span-6">
            <WoodenSignboard label="Sunset Harbour" dark />
            <h2 className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight text-[#F4EFE1] sm:text-5xl">
              {contactContent.headline}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#D8C79F]">
              {contactContent.subtext}
            </p>

            {/* Harbour Office Channels */}
            <div className="contact-channels-list mt-8 divide-y-2 divide-[#A96B3E]/25 border-y-2 border-[#A96B3E]/30">
              <div className="contact-channel-item flex items-center justify-between py-4">
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F4C152]">
                    Email
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#F4EFE1]">
                    {contactInfo.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 border-2 border-[#A96B3E]/50 bg-[#2A190D] px-3 py-1.5 font-pixel text-xs uppercase text-[#F4EFE1] transition-colors hover:border-[#F4C152] hover:text-[#F4C152]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={contactInfo.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-item group flex items-center justify-between py-4"
              >
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F4C152]">
                    WhatsApp
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#F4EFE1] group-hover:text-[#F4C152]">
                    {contactInfo.whatsappNumber}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A96B3E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4C152]" />
              </a>

              <a
                href={contactInfo.githubHref}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-item group flex items-center justify-between py-4"
              >
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F4C152]">
                    GitHub
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#F4EFE1] group-hover:text-[#F4C152]">
                    {contactInfo.githubLabel}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A96B3E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4C152]" />
              </a>
            </div>
          </div>

          {/* Right: Harbour Post / Message-in-a-Bottle Dispatch Form */}
          <div className="contact-form-reveal lg:col-span-6">
            <div className="rpg-wood-panel p-3 sm:p-4">
              <div className="rpg-parchment-box p-5 text-[#151B26] sm:p-7">
                <div className="flex items-center justify-between border-b-2 border-[#3D2312]/20 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 border border-[#151B26] bg-[#C94232]"
                    />
                    <span className="font-pixel text-xs uppercase text-[#151B26]">
                      Send me a message
                    </span>
                  </div>
                  <span className="hidden font-mono-tech text-xs uppercase sm:inline tracking-wider text-[#7C4A27]">
                    {identity.location}
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-xs uppercase tracking-wider text-[#3D2312]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full border-2 border-[#3D2312]/35 bg-[#FFF9EC] px-3.5 py-2.5 text-sm text-[#151B26] placeholder-[#7C6D55] focus:border-[#C94232]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-xs uppercase tracking-wider text-[#3D2312]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full border-2 border-[#3D2312]/35 bg-[#FFF9EC] px-3.5 py-2.5 text-sm text-[#151B26] placeholder-[#7C6D55] focus:border-[#C94232]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block font-mono-tech text-xs uppercase tracking-wider text-[#3D2312]"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      autoComplete="off"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 w-full border-2 border-[#3D2312]/35 bg-[#FFF9EC] px-3.5 py-2.5 text-sm text-[#151B26] focus:border-[#C94232]"
                    >
                      <option value="Business Website">Business Website</option>
                      <option value="E-commerce Development">
                        E-commerce Development
                      </option>
                      <option value="Custom Web Application">
                        Custom Web Application
                      </option>
                      <option value="Website Redesign & Improvements">
                        Website Redesign &amp; Improvements
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-xs uppercase tracking-wider text-[#3D2312]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      autoComplete="off"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, timeline, or what you'd like to build…"
                      className="mt-1.5 w-full resize-none border-2 border-[#3D2312]/35 bg-[#FFF9EC] px-3.5 py-2.5 text-sm text-[#151B26] placeholder-[#7C6D55] focus:border-[#C94232]"
                    />
                  </div>

                  {feedback && (
                    <div
                      role="status"
                      className={`border-2 p-3.5 text-xs leading-relaxed ${
                        status === 'error'
                          ? 'border-[#C94232] bg-[#C94232]/10 text-[#9c2f23]'
                          : status === 'sent'
                            ? 'border-[#2E7D5B] bg-[#2E7D5B]/10 text-[#2E7D5B]'
                            : 'border-[#3D2312]/35 bg-[#FFF9EC] text-[#3D2312]'
                      }`}
                    >
                      <p>{feedback}</p>
                      {status === 'fallback' && (
                        <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={whatsappInquiryHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center border-2 border-[#151B26] bg-[#7C4A27] px-4 py-2 font-pixel text-xs uppercase text-[#F4EFE1] hover:bg-[#A93123]"
                        >
                          WhatsApp
                        </a>
                        <a
                          href={emailInquiryHref}
                          className="inline-flex items-center border-2 border-[#151B26] bg-[#7C4A27] px-4 py-2 font-pixel text-xs uppercase text-[#F4EFE1] hover:bg-[#A93123]"
                        >
                          Email
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex items-center gap-1.5 border-2 border-[#151B26] bg-[#151B26] px-4 py-2 font-pixel text-xs uppercase text-[#F4EFE1] hover:bg-[#C94232]"
                        >
                          {copiedInquiry ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          <span>
                            {copiedInquiry
                              ? 'Copied'
                              : 'Copy message'}
                          </span>
                        </button>
                        </div>
                      )}
                    </div>
                  )}

                  <MagneticButton className="w-full" strength={0.14}>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-pixel-wood inline-flex w-full items-center justify-center gap-2.5 px-6 py-3.5 font-pixel text-xs uppercase disabled:opacity-60"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Final Sign-off Footer */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#A96B3E]/25 pt-7">
          <div>
            <p className="font-pixel text-xs text-[#F4C152] sm:text-sm">
              {contactContent.signOff}
            </p>
            <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A5B4C7]">
              © {new Date().getFullYear()} {identity.name} · {identity.location}
            </p>
          </div>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home', 0);
            }}
            className="btn-pixel-parchment inline-flex items-center gap-2 px-4 py-2 font-pixel text-xs uppercase"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
