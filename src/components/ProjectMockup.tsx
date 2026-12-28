import { ProjectMockupType } from '../data/portfolio';

interface ProjectMockupProps {
  type: ProjectMockupType;
}

export function ProjectMockup({ type }: ProjectMockupProps) {
  return (
    <div className="group/mockup relative h-full w-full overflow-hidden border-2 border-[#F4EFE1]/20 bg-[#0A1320] p-3 sm:p-4">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b-2 border-[#F4EFE1]/12 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 bg-[#C94232]" />
          <span className="h-2.5 w-2.5 bg-[#E6A835]" />
          <span className="h-2.5 w-2.5 bg-[#2E7D5B]" />
        </div>
        <div className="truncate font-mono-tech text-xs tracking-wider text-[#A5B4C7]">
          {type === 'wisdom-oak' && 'Wisdom Oak · Website + Portal'}
          {type === 'ecommerce' && 'bVoir Storefront + Admin'}
          {type === 'dukandar' && 'Dukandar AI · WhatsApp Webhook'}
          {type === 'shadowsoc' && 'SHADOWSOC · 3D Topology'}
          {type === 'smart-campus' && 'Smart Campus · Service Desk'}
        </div>
      </div>

      {/* Mockup Canvas */}
      <div className="mt-3 h-[calc(100%-2.25rem)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/mockup:scale-[1.015]">
        {type === 'wisdom-oak' && (
          <div className="grid h-full grid-cols-12 gap-1.5 sm:gap-2.5">
            {/* School Public Website */}
            <div className="col-span-6 flex flex-col justify-between border border-[#F4EFE1]/15 bg-[#F0F6FC] p-2 text-[#0F2D4F] sm:p-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#0F2D4F]/15 pb-1">
                  <span className="font-pixel text-[10px] text-[#0F2D4F] sm:text-[11px]">
                    WISDOM OAK
                  </span>
                  <span className="bg-[#765D12] px-1 py-0.5 font-mono-tech text-[10px] text-white sm:px-1.5 sm:text-[10px]">
                    Admissions
                  </span>
                </div>
                <div className="mt-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#765D12] sm:mt-2.5 sm:text-[10px]">
                  Linking Learning to Life
                </div>
                <div className="mt-0.5 text-xs font-bold leading-tight text-[#0F2D4F] sm:mt-1 sm:text-sm">
                  Curiosity &amp; Confidence.
                </div>
                <div className="mt-1.5 hidden grid-cols-2 gap-1.5 sm:grid">
                  <div className="border border-[#0F2D4F]/15 bg-white p-1.5 font-mono-tech text-[10px]">
                    01 / Classrooms
                  </div>
                  <div className="border border-[#0F2D4F]/15 bg-white p-1.5 font-mono-tech text-[10px]">
                    02 / Discovery
                  </div>
                </div>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-[#0F2D4F]/15 pt-1 font-mono-tech text-[10px] text-[#465063] sm:mt-2 sm:pt-1.5 sm:text-[10px]">
                <span>Next.js 16</span>
                <span>Playwright QA</span>
              </div>
            </div>

            {/* School LMS Portal */}
            <div className="col-span-6 flex flex-col justify-between border border-[#F4EFE1]/15 bg-[#122033] p-2 text-[#F4EFE1] sm:p-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#F4EFE1]/12 pb-1">
                  <span className="font-pixel text-[10px] text-[#E6A835] sm:text-[11px]">
                    SCHOOL PORTAL
                  </span>
                  <span className="bg-[#27694D] px-1 py-0.5 font-mono-tech text-[10px] sm:px-1.5 sm:text-[10px]">
                    3 Logins
                  </span>
                </div>
                <div className="mt-1.5 space-y-1 sm:mt-2.5 sm:space-y-1.5">
                  {[
                    { k: 'Students', v: '55+ Active · 4 Classes' },
                    { k: 'Challans', v: 'Bilingual 3-Copy Print' },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="border border-[#F4EFE1]/10 bg-[#182A42] px-1.5 py-1 sm:px-2 sm:py-1.5"
                    >
                      <div className="font-mono-tech text-[10px] uppercase text-[#E6A835] sm:text-[10px]">
                        {row.k}
                      </div>
                      <div className="truncate text-[11px] font-medium text-[#F4EFE1] sm:text-xs">
                        {row.v}
                      </div>
                    </div>
                  ))}
                  <div className="hidden border border-[#F4EFE1]/10 bg-[#182A42] px-2 py-1.5 sm:block">
                    <div className="font-mono-tech text-[10px] uppercase text-[#E6A835]">
                      Records
                    </div>
                    <div className="truncate text-xs font-medium text-[#F4EFE1]">
                      Marks · Diary · Slips
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-[#F4EFE1]/12 pt-1 font-mono-tech text-[10px] text-[#A5B4C7] sm:mt-2 sm:pt-1.5 sm:text-[10px]">
                <span>Express + SQLite</span>
                <span className="text-[#7FE0B4]">Live</span>
              </div>
            </div>
          </div>
        )}

        {type === 'ecommerce' && (
          <div className="grid h-full grid-cols-12 gap-1.5 sm:gap-2.5">
            {/* Storefront */}
            <div className="col-span-7 flex flex-col justify-between border border-[#F4EFE1]/15 bg-[#122033] p-2 sm:p-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#F4EFE1]/12 pb-1.5">
                  <span className="font-pixel text-[10px] uppercase text-[#F4EFE1] sm:text-[11px]">
                    Storefront
                  </span>
                  <span className="bg-[#B23627] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#F4EFE1] sm:text-[10px]">
                    Coupons
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-2.5 sm:gap-2">
                  {[
                    { name: 'Product A', tag: 'Size · Colour' },
                    { name: 'Product B', tag: 'In stock' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="border border-[#F4EFE1]/12 bg-[#182A42] p-1.5 sm:p-2"
                    >
                      <div className="h-9 bg-[#223957] sm:h-12" />
                      <div className="mt-1 truncate text-[11px] font-medium text-[#F4EFE1] sm:mt-1.5 sm:text-xs">
                        {item.name}
                      </div>
                      <div className="truncate font-mono-tech text-[10px] text-[#A5B4C7] sm:text-[10px]">
                        {item.tag}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-1.5 flex items-center justify-between border-t border-[#F4EFE1]/12 pt-1.5 font-mono-tech text-[10px] text-[#A5B4C7] sm:mt-2 sm:pt-2 sm:text-[10px]">
                <span>NextAuth</span>
                <span className="text-[#7FE0B4]">AWS EC2 · Nginx</span>
              </div>
            </div>

            {/* Admin & Cloud Panel */}
            <div className="col-span-5 flex flex-col justify-between border border-[#F4EFE1]/15 bg-[#16263B] p-2 sm:p-3">
              <div>
                <div className="font-pixel text-[10px] uppercase text-[#E6A835] sm:text-[11px]">
                  Admin &amp; Ops
                </div>
                <div className="mt-2 space-y-1 sm:mt-2.5 sm:space-y-1.5">
                  {['Products', 'Coupons', 'Orders', 'PM2 Daemon'].map(
                    (nav, i) => (
                      <div
                        key={nav}
                        className={`truncate px-1.5 py-0.5 font-mono-tech text-[10px] sm:px-2 sm:py-1 sm:text-[11px] ${
                          i === 0
                            ? 'border-l-2 border-[#C94232] bg-[#F4EFE1]/10 text-[#F4EFE1]'
                            : 'text-[#A5B4C7]'
                        }`}
                      >
                        {nav}
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="border-t border-[#F4EFE1]/12 pt-1.5 sm:pt-2">
                <div className="truncate font-mono-tech text-[10px] uppercase text-[#A5B4C7] sm:text-[10px]">
                  MongoDB + Swap
                </div>
                <div className="mt-1 h-1.5 w-full bg-[#223957]">
                  <div className="h-full w-4/5 bg-[#E6A835]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {type === 'dukandar' && (
          <div className="grid h-full grid-cols-12 gap-1.5 sm:gap-2.5">
            {/* WhatsApp Voice Thread */}
            <div className="col-span-7 flex flex-col justify-between border border-[#F4EFE1]/15 bg-[#0F241E] p-2 text-[#F4EFE1] sm:p-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#F4EFE1]/12 pb-1.5">
                  <span className="font-pixel text-[10px] text-[#7FE0B4] sm:text-[11px]">
                    WhatsApp
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#9BE2BE] sm:text-[10px]">
                    7 Languages
                  </span>
                </div>
                <div className="mt-1.5 space-y-1.5 sm:mt-2.5 sm:space-y-2">
                  <div className="border border-[#F4EFE1]/15 bg-[#16362B] p-1.5 sm:p-2">
                    <div className="font-mono-tech text-[10px] text-[#9BE2BE] sm:text-[10px]">
                      Voice Note (Urdu / Punjabi)
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug font-medium sm:mt-1 sm:text-xs">
                      &ldquo;5 kilo cheeni cash bechi, Bilal ka udhaar likh lo.&rdquo;
                    </div>
                  </div>
                  <div className="border border-[#E6A835]/30 bg-[#1B2B26] p-1.5 sm:p-2">
                    <div className="font-mono-tech text-[10px] text-[#E6A835] sm:text-[10px]">
                      Gemini TTS Reply
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#E8D8B2] sm:mt-1 sm:text-xs">
                      Stock &amp; Khata ledger synced.
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-[#F4EFE1]/12 pt-1 font-mono-tech text-[10px] text-[#9BE2BE] sm:mt-2 sm:pt-1.5 sm:text-[10px]">
                <span>Meta Cloud API</span>
                <span>MP3 Audio</span>
              </div>
            </div>

            {/* Tool-Calling Ledger */}
            <div className="col-span-5 flex flex-col justify-between border border-[#F4EFE1]/15 bg-[#16263B] p-2 sm:p-3">
              <div>
                <div className="font-pixel text-[10px] uppercase text-[#E6A835] sm:text-[11px]">
                  10 AI Tools
                </div>
                <div className="mt-2 space-y-1 font-mono-tech text-[10px] sm:mt-2.5 sm:space-y-1.5 sm:text-[10px]">
                  {[
                    'record_sale()',
                    'check_stock()',
                    'khata_balance()',
                    'record_expense()',
                  ].map((fn) => (
                    <div
                      key={fn}
                      className="truncate border border-[#F4EFE1]/12 bg-[#0F1B2B] px-1.5 py-0.5 text-[#A5B4C7] sm:px-2 sm:py-1"
                    >
                      {fn}
                    </div>
                  ))}
                </div>
              </div>
              <div className="truncate border-t border-[#F4EFE1]/12 pt-1 font-mono-tech text-[10px] text-[#A5B4C7] sm:pt-1.5 sm:text-[10px]">
                SQLite · Guardrails
              </div>
            </div>
          </div>
        )}

        {type === 'shadowsoc' && (
          <div className="flex h-full flex-col justify-between border border-[#F4EFE1]/15 bg-[#080F1A] p-3 text-[#F4EFE1]">
            <div className="flex items-center justify-between border-b border-[#F4EFE1]/12 pb-2">
              <span className="font-pixel text-[11px] text-[#E6A835]">
                SHADOWSOC // 3D TOPOLOGY
              </span>
              <span className="bg-[#B23627] px-2 py-0.5 font-mono-tech text-[10px]">
                SSE Live · ~7 ms ML
              </span>
            </div>

            <div className="my-auto grid grid-cols-3 gap-2 py-2">
              {[
                { node: 'Cowrie SSH', status: 'Adaptive Decoy' },
                { node: 'Dionaea', status: 'Payload Trap' },
                { node: 'Conpot ICS', status: 'Telemetry SSE' },
              ].map((h) => (
                <div
                  key={h.node}
                  className="border border-[#2D6F91]/50 bg-[#101E30] p-2 text-center"
                >
                  <div className="mx-auto mb-1.5 h-2.5 w-2.5 bg-[#459E72]" />
                  <div className="font-pixel text-[10px] text-[#F4EFE1]">{h.node}</div>
                  <div className="mt-0.5 truncate font-mono-tech text-[10px] text-[#A5B4C7]">
                    {h.status}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4EFE1]/12 pt-2 font-mono-tech text-[10px] text-[#A5B4C7]">
              <span>LightGBM (548 features) + SHAP</span>
              <span className="text-[#E6A835]">MITRE ATT&amp;CK · ELK</span>
            </div>
          </div>
        )}

        {type === 'smart-campus' && (
          <div className="flex h-full flex-col justify-between border border-[#F4EFE1]/15 bg-[#122033] p-3 text-[#F4EFE1]">
            <div className="flex items-center justify-between border-b border-[#F4EFE1]/12 pb-2">
              <span className="font-pixel text-[11px] text-[#F4EFE1]">
                Angular 19 // Service Desk
              </span>
              <span className="border border-[#459E72]/50 bg-[#16362B] px-2 py-0.5 font-mono-tech text-[10px] text-[#9BE2BE]">
                JWT + Helmet
              </span>
            </div>

            <div className="my-auto space-y-2 py-1.5">
              {[
                { id: '#REQ-108', title: 'Lab Network Port Fault', stage: 'In Progress' },
                { id: '#REQ-109', title: 'Projector Maintenance — C-Block', stage: 'Assigned' },
                { id: '#REQ-110', title: 'ID Card Re-issue Request', stage: 'Resolved' },
              ].map((row, idx) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between border border-[#F4EFE1]/10 bg-[#182A42] px-2.5 py-1.5"
                >
                  <div className="min-w-0 pr-2">
                    <span className="font-mono-tech text-[10px] text-[#E6A835]">
                      {row.id}
                    </span>
                    <div className="truncate text-xs font-medium text-[#F4EFE1]">
                      {row.title}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-2 py-0.5 font-mono-tech text-[10px] uppercase ${
                      idx === 2
                        ? 'bg-[#3CC28A]/20 text-[#7FE0B4]'
                        : 'bg-[#F4EFE1]/10 text-[#F4EFE1]'
                    }`}
                  >
                    {row.stage}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#F4EFE1]/12 pt-2 font-mono-tech text-[10px] text-[#A5B4C7]">
              <span>Student &amp; Admin RBAC</span>
              <span>5-Stage State Machine</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
