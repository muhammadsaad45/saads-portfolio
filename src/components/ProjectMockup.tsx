import { ReactNode } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectMockupProps {
  project: ProjectItem;
}

/** Shows the project's screenshot when it has one, otherwise a preview with sample data. */
export function ProjectMockup({ project }: ProjectMockupProps) {
  const preview = previews[project.mockupType];

  return (
    <div className="group/mockup relative flex h-full w-full flex-col overflow-hidden border-2 border-[#F4EFE1]/20 bg-[#0A1320] p-3 sm:p-4">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-[#F4EFE1]/12 pb-2 text-xs text-[#A5B4C7]">
        <span className="truncate">{preview.title}</span>
        {!project.screenshot && <span className="shrink-0">Sample data</span>}
      </div>

      <div className="@container mt-3 min-h-0 flex-1 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/mockup:scale-[1.015]">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div role="img" aria-label={preview.alt} className="h-full">
            {preview.render()}
          </div>
        )}
      </div>
    </div>
  );
}

/* Two panes side by side, or only the main one where space is tight */
function Panes({ main, side }: { main: ReactNode; side: ReactNode }) {
  return (
    <div className="grid h-full grid-cols-1 gap-3 @md:grid-cols-12">
      <div className="min-h-0 overflow-hidden @md:col-span-7">{main}</div>
      <div className="hidden min-h-0 overflow-hidden @md:col-span-5 @md:block">{side}</div>
    </div>
  );
}

/* ---------- Wisdom Oak: bilingual fee slip and attendance ---------- */

const slipRows = [
  { en: 'Student', value: 'Ayesha Khan', ur: 'نام' },
  { en: 'Class', value: '3', ur: 'جماعت' },
  { en: 'Month', value: 'October 2026', ur: 'مہینہ' },
  { en: 'Fee', value: 'Rs 3,500', ur: 'فیس' },
];

const attendance = [
  ['Ayesha Khan', true],
  ['Bilal Ahmed', true],
  ['Fatima Noor', false],
  ['Hamza Ali', true],
  ['Maryam Iqbal', true],
  ['Usman Tariq', true],
  ['Zainab Shah', true],
  ['Ibrahim Malik', false],
] as const;

function WisdomOak() {
  return (
    <Panes
      main={
        <div className="flex h-full flex-col bg-[#FFFDF6] p-3 text-[#0F2D4F] @md:p-4">
          <div className="flex items-baseline justify-between gap-3 border-b-2 border-[#0F2D4F] pb-2">
            <span className="text-sm font-semibold">Wisdom Oak School</span>
            <span className="text-xs">Fee slip</span>
          </div>
          <div className="mt-1">
            {slipRows.map((row) => (
              <div
                key={row.en}
                className="grid grid-cols-[4rem_1fr_auto] items-center gap-2 border-b border-[#0F2D4F]/15 py-1.5 text-xs"
              >
                <span className="text-[#4A5F78]">{row.en}</span>
                <span className="font-medium tabular-nums">{row.value}</span>
                <span lang="ur" dir="rtl" className="text-sm leading-5">
                  {row.ur}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between bg-[#0F2D4F] px-3 py-1.5 text-xs font-semibold text-[#FFFDF6]">
            <span>Total</span>
            <span className="tabular-nums">Rs 3,500</span>
            <span lang="ur" dir="rtl" className="text-sm leading-5">
              کل رقم
            </span>
          </div>
          <div className="mt-auto hidden justify-between pt-3 text-[11px] text-[#4A5F78] @md:flex">
            <span className="border-t border-[#0F2D4F]/40 pt-1">Parent signature</span>
            <span className="border-t border-[#0F2D4F]/40 pt-1">Office stamp</span>
          </div>
        </div>
      }
      side={
        <div className="h-full bg-[#F0F4F8] p-3 text-[#0F2D4F]">
          <div className="text-sm font-semibold">Attendance</div>
          <div className="mb-2 text-xs text-[#4A5F78]">Class 3</div>
          {attendance.map(([name, here]) => (
            <div
              key={name}
              className="flex h-8 items-center justify-between border-t border-[#0F2D4F]/12 text-xs"
            >
              <span className="truncate">{name}</span>
              <span className={here ? 'text-[#22633F]' : 'font-medium text-[#A93123]'}>
                {here ? 'Present' : 'Absent'}
              </span>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* ---------- bVoir: product page and stock list ---------- */

const stock = [
  ['Cotton T-shirt', 42],
  ['Canvas tote', 18],
  ['Wool cap', 6],
  ['Linen shirt', 27],
  ['Denim jacket', 11],
  ['Knit scarf', 33],
  ['Leather belt', 15],
] as const;

function Shirt() {
  return (
    <svg viewBox="0 0 120 120" className="h-full max-h-44 w-full">
      <path
        d="M42 18 L16 32 L6 56 L25 64 L31 54 L31 106 L89 106 L89 54 L95 64 L114 56 L104 32 L78 18 Q60 36 42 18Z"
        fill="#2F6B7E"
      />
      <path d="M42 18 Q60 36 78 18 L73 16 Q60 28 47 16Z" fill="#1F4E5E" />
      <path d="M89 54 L89 106 L76 106 Q82 78 80 46Z" fill="#275C6D" />
      <path d="M31 54 L31 70 M25 64 L31 54 M95 64 L89 54" stroke="#1F4E5E" strokeWidth="1.5" />
    </svg>
  );
}

function Store() {
  return (
    <Panes
      main={
        <div className="grid h-full grid-cols-[2fr_3fr] gap-3 bg-[#FBFAF7] p-3 text-[#1F1D1A] @md:gap-4 @md:p-4">
          <div className="flex min-h-0 items-center bg-[#E7E2D8] p-2">
            <Shirt />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold">Cotton T-shirt</div>
            <div className="text-xs tabular-nums text-[#5E574D]">Rs 2,500</div>
            <div className="mt-2 flex gap-2">
              {['#2F6B7E', '#1F1D1A', '#C8A46A'].map((c, i) => (
                <span
                  key={c}
                  style={{ backgroundColor: c }}
                  className={`h-5 w-5 ${i === 0 ? 'outline-2 outline-offset-2 outline-[#1F1D1A]' : ''}`}
                />
              ))}
            </div>
            <div className="mt-3 flex gap-1 text-xs">
              {['S', 'M', 'L'].map((size) => (
                <span
                  key={size}
                  className={`grid h-6 w-7 place-items-center border ${
                    size === 'M'
                      ? 'border-[#1F1D1A] bg-[#1F1D1A] text-[#FBFAF7]'
                      : 'border-[#1F1D1A]/25'
                  }`}
                >
                  {size}
                </span>
              ))}
            </div>
            <div className="mt-3 space-y-1 border-t border-[#1F1D1A]/15 pt-2 text-xs tabular-nums">
              <div className="flex justify-between text-[#22633F]">
                <span>Code SAVE10</span>
                <span>−Rs 250</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>Rs 2,250</span>
              </div>
            </div>
            <div className="mt-3 hidden h-8 place-items-center bg-[#2F6B7E] text-xs font-medium text-white @md:grid">
              Add to cart
            </div>
          </div>
        </div>
      }
      side={
        <div className="h-full bg-[#1B2127] p-3 text-[#EDEBE6]">
          <div className="text-sm font-semibold">Products</div>
          <div className="mb-2 flex justify-between text-xs text-[#A3A9AE]">
            <span>Admin area</span>
            <span>In stock</span>
          </div>
          {stock.map(([name, count]) => (
            <div
              key={name}
              className="flex h-8 items-center justify-between border-t border-[#EDEBE6]/10 text-xs"
            >
              <span className="truncate">{name}</span>
              <span className={`tabular-nums ${count < 10 ? 'text-[#F4C152]' : ''}`}>{count}</span>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* ---------- Dukandar: voice note in, ledger entry out ---------- */

const WAVE = [5, 9, 14, 8, 17, 12, 20, 10, 15, 7, 18, 13, 9, 16, 6, 12, 19, 8, 11, 5];

function VoiceNote({ time, played }: { time: string; played: number }) {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 12 14" className="h-3.5 w-3 shrink-0">
        <path d="M1 1 L11 7 L1 13Z" fill="#1F3B32" />
      </svg>
      <svg viewBox="0 0 120 22" className="h-5 min-w-0 flex-1" preserveAspectRatio="none">
        {WAVE.map((h, i) => (
          <rect
            key={i}
            x={i * 6}
            y={11 - h / 2}
            width="3"
            height={h}
            fill={i < played ? '#1C7C5C' : '#8FA89E'}
          />
        ))}
      </svg>
      <span className="shrink-0 text-[11px] tabular-nums text-[#4C625A]">{time}</span>
    </div>
  );
}

const ledger = [
  ['Sale', 'Sugar, 5 kg', 'Rs 800'],
  ['Credit', 'Bilal owes', 'Rs 800'],
  ['Stock', 'Sugar left', '45 kg'],
] as const;

function Dukandar() {
  return (
    <Panes
      main={
        <div className="flex h-full flex-col gap-2 bg-[#E9E2D3] p-2 text-[#1B2B26] @md:gap-3 @md:p-4">
          <div className="ml-auto w-[96%] bg-[#D5F0C9] p-2 @md:w-[88%] @md:p-2.5">
            <VoiceNote time="0:04" played={20} />
            <p className="mt-1.5 text-xs leading-snug font-medium">
              &ldquo;5 kilo cheeni bechi, Bilal ke udhaar mein likh lo.&rdquo;
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#4C625A]">
              Sold 5 kg of sugar, put it on Bilal&apos;s credit
            </p>
          </div>
          <div className="mr-auto w-[96%] bg-white p-2 @md:w-[88%] @md:p-2.5">
            <VoiceNote time="0:06" played={7} />
            <p className="mt-1.5 text-xs leading-snug font-medium">
              &ldquo;Likh liya. Bilal ke zimmay 800 rupay hain.&rdquo;
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#4C625A]">
              Noted. Bilal owes 800 rupees
            </p>
          </div>
          <div className="ml-auto hidden w-[88%] bg-[#D5F0C9] p-2.5 @md:block">
            <VoiceNote time="0:02" played={20} />
            <p className="mt-1.5 text-xs leading-snug font-medium">
              &ldquo;Cheeni kitni bachi hai?&rdquo;
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#4C625A]">How much sugar is left?</p>
          </div>
        </div>
      }
      side={
        <div className="h-full bg-[#12352B] p-3 text-[#EEF5EF]">
          <div className="text-sm font-semibold">Shop ledger</div>
          <div className="mb-2 text-xs text-[#A9C7BA]">Added from this voice note</div>
          {ledger.map(([kind, what, amount]) => (
            <div key={kind} className="border-t border-[#EEF5EF]/15 py-2 text-xs">
              <div className="text-[#A9C7BA]">{kind}</div>
              <div className="mt-0.5 flex justify-between gap-2">
                <span className="truncate">{what}</span>
                <span className="shrink-0 font-semibold tabular-nums">{amount}</span>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* ---------- SHADOWSOC: decoys on a 3D map, attacks arriving ---------- */

const iso = (x: number, y: number): [number, number] => [160 + (x - y) * 22, 34 + (x + y) * 11];

const decoys = [
  { x: 2, y: 5, h: 30, name: 'SSH decoy', hit: true },
  { x: 5.2, y: 2.4, h: 22, name: 'File decoy', hit: false },
  { x: 6, y: 6, h: 38, name: 'Factory decoy', hit: false },
];

const attacks = [
  { from: [18, 52], to: 0, hot: true },
  { from: [300, 48], to: 1, hot: false },
  { from: [296, 206], to: 2, hot: false },
];

const events = [
  ['203.0.113.24', 'Password guessing'],
  ['198.51.100.7', 'Port scan'],
  ['192.0.2.61', 'Malware upload'],
  ['203.0.113.90', 'Port scan'],
  ['198.51.100.38', 'Password guessing'],
  ['192.0.2.115', 'Port scan'],
] as const;

function Tower({ x, y, h, hit }: (typeof decoys)[number]) {
  const [cx, cy] = iso(x, y);
  const w = 15;
  const d = 7.5;
  const [top, left, right] = hit
    ? ['#F08A6C', '#C94232', '#8E2B20']
    : ['#8CC7DB', '#3F86A3', '#285E77'];
  return (
    <g>
      <path d={`M${cx - w} ${cy - h} L${cx} ${cy + d - h} L${cx} ${cy + d} L${cx - w} ${cy}Z`} fill={left} />
      <path d={`M${cx + w} ${cy - h} L${cx} ${cy + d - h} L${cx} ${cy + d} L${cx + w} ${cy}Z`} fill={right} />
      <path d={`M${cx} ${cy - d - h} L${cx + w} ${cy - h} L${cx} ${cy + d - h} L${cx - w} ${cy - h}Z`} fill={top} />
    </g>
  );
}

function ShadowSoc() {
  return (
    <Panes
      main={
        <div className="h-full bg-[#0D1A28]">
          <svg viewBox="0 0 320 236" className="h-full w-full">
            {Array.from({ length: 9 }, (_, i) => {
              const [a, b] = [iso(i, 0), iso(i, 8)];
              const [c, d] = [iso(0, i), iso(8, i)];
              return (
                <path
                  key={i}
                  d={`M${a} L${b} M${c} L${d}`}
                  stroke="#2D5670"
                  strokeOpacity="0.7"
                  fill="none"
                />
              );
            })}
            {decoys.map((t) => (
              <Tower key={t.name} {...t} />
            ))}
            {attacks.map(({ from, to, hot }) => {
              const t = decoys[to];
              const [tx, ty] = iso(t.x, t.y);
              const end = ty - t.h;
              return (
                <g key={to}>
                  <path
                    d={`M${from} Q${(from[0] + tx) / 2} ${Math.min(from[1], end) - 34} ${tx} ${end}`}
                    fill="none"
                    stroke={hot ? '#F4C152' : '#7FA9BC'}
                    strokeWidth={hot ? 2 : 1.25}
                    strokeDasharray={hot ? undefined : '4 4'}
                  />
                  <circle cx={from[0]} cy={from[1]} r="3" fill={hot ? '#F4C152' : '#7FA9BC'} />
                </g>
              );
            })}
            {decoys.map((t) => {
              const [x, y] = iso(t.x, t.y);
              return (
                <text key={t.name} x={x} y={y + 22} textAnchor="middle" fontSize="11" fill="#E4EDF2">
                  {t.name}
                </text>
              );
            })}
          </svg>
        </div>
      }
      side={
        <div className="h-full bg-[#142536] p-3 text-[#E4EDF2]">
          <div className="text-sm font-semibold">Attacks</div>
          <div className="mb-2 text-xs text-[#9DB3C2]">Newest first</div>
          {events.map(([ip, kind], i) => (
            <div
              key={ip}
              className={`border-t border-[#E4EDF2]/12 py-1.5 text-xs ${i === 0 ? 'text-[#F4C152]' : ''}`}
            >
              <div className="font-medium">{kind}</div>
              <div className="font-mono-tech text-[11px] text-[#9DB3C2]">{ip}</div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* ---------- Smart Campus: one request, and the admin's list ---------- */

const requests = [
  ['Broken projector', 'In progress'],
  ['Lost ID card', 'Assigned'],
  ['Lab network fault', 'Submitted'],
  ['Library AC not working', 'Resolved'],
  ['Broken chair, Room 12', 'Resolved'],
  ['Printer out of toner', 'Resolved'],
] as const;

const stages = ['Submitted', 'Assigned', 'In progress', 'Resolved'];

function SmartCampus() {
  return (
    <Panes
      main={
        <div className="flex h-full flex-col bg-[#F7F8F5] p-3 text-[#1D2B2A] @md:p-4">
          <div className="text-xs text-[#55645F]">My request</div>
          <div className="text-sm font-semibold">Broken projector, Room 204</div>
          <div className="mt-3 flex min-h-0 flex-1 flex-col @md:mt-4">
            {stages.map((stage, i) => (
              <div key={stage} className="flex gap-3 not-last:flex-1">
                <div className="flex w-3 flex-col items-center">
                  <span
                    className={`mt-0.5 h-3 w-3 shrink-0 border-2 ${
                      i < 2
                        ? 'border-[#1F7A6D] bg-[#1F7A6D]'
                        : i === 2
                          ? 'border-[#1F7A6D] bg-[#F7F8F5]'
                          : 'border-[#B9C3BE] bg-[#F7F8F5]'
                    }`}
                  />
                  {i < stages.length - 1 && (
                    <span
                      className={`min-h-4 w-0.5 flex-1 ${i < 2 ? 'bg-[#1F7A6D]' : 'bg-[#B9C3BE]'}`}
                    />
                  )}
                </div>
                <div
                  className={`pb-3 text-xs leading-4 @md:pb-5 ${
                    i === 2 ? 'font-semibold text-[#1F6A5F]' : i > 2 ? 'text-[#66736E]' : ''
                  }`}
                >
                  {stage}
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      side={
        <div className="h-full bg-[#173632] p-3 text-[#EAF2EF]">
          <div className="text-sm font-semibold">All requests</div>
          <div className="mb-2 text-xs text-[#A5C2BB]">Admin dashboard</div>
          {requests.map(([title, stage], i) => (
            <div key={title} className="border-t border-[#EAF2EF]/12 py-1.5 text-xs">
              <div className="truncate font-medium">{title}</div>
              <div className={i === 0 ? 'text-[#F4C152]' : 'text-[#A5C2BB]'}>{stage}</div>
            </div>
          ))}
        </div>
      }
    />
  );
}

const previews: Record<
  ProjectItem['mockupType'],
  { title: string; alt: string; render: () => ReactNode }
> = {
  'wisdom-oak': {
    title: 'School portal',
    alt: 'Preview of the school portal: a fee slip in English and Urdu beside a class attendance list',
    render: WisdomOak,
  },
  ecommerce: {
    title: 'Online store',
    alt: 'Preview of the online store: a product page with colours, sizes and a discount code, beside the admin stock list',
    render: Store,
  },
  dukandar: {
    title: 'WhatsApp chat',
    alt: 'Preview of the assistant: a shopkeeper sends a voice note and the sale, credit and stock are recorded',
    render: Dukandar,
  },
  shadowsoc: {
    title: 'Attack map',
    alt: 'Preview of the security dashboard: attacks landing on decoy servers on a 3D map, beside a list of attacks',
    render: ShadowSoc,
  },
  'smart-campus': {
    title: 'Campus help desk',
    alt: 'Preview of the help desk: the progress of one request, beside the admin list of all requests',
    render: SmartCampus,
  },
};
