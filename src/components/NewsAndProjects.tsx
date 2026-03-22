import { useState } from 'react';
import { Globe2, Newspaper, ExternalLink, Link as LinkIcon } from 'lucide-react';

interface Item {
  id: number;
  type: 'news' | 'project';
  title: string;
  date: string;
  badge: string;
  description: string;
  url?: string;
  embedUrl?: string;
}

const items: Item[] = [
  {
    id: 1,
    type: 'news',
    title: "Jomwanjes Technologies launches AI Music Studio",
    date: '2026-02-01',
    badge: 'AI MUSIC',
    description:
      'We now offer full AI-powered music generation for adverts, YouTube creators, film scores, and events – tailored to Kenyan and international sounds.',
    url: 'https://www.youtube.com/@Josephnjenga254',
  },
  {
    id: 2,
    type: 'project',
    title: 'Featured Client Website: Modern Business Showcase',
    date: '2026-01-10',
    badge: 'WEB PROJECT',
    description:
      'A fully responsive, fast-loading business website with blog, portfolio, and WhatsApp integration — similar in scope to our FastWeb-style solutions.',
    embedUrl: 'https://fastweb.co.ke/',
    url: 'https://fastweb.co.ke/',
  },
  {
    id: 3,
    type: 'news',
    title: 'Now offering advanced management & automation systems',
    date: '2025-11-20',
    badge: 'SYSTEMS',
    description:
      'Integrated ERP, CRM, HR, and inventory systems with automation for approvals, notifications, and reporting for SMEs and enterprises.',
  },
  {
    id: 4,
    type: 'project',
    title: 'Embedded Demo: Sample Client Portal UI',
    date: '2025-09-05',
    badge: 'CLIENT PORTAL',
    description:
      'This section is ready for you to embed any live portals, dashboards, or demo sites you build in future using secure iframe previews.',
    embedUrl: 'https://example.com',
  },
];

export default function NewsAndProjects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];

  const handleSelect = (index: number) => {
    setActiveIndex(index);
  };

  const formattedDate = new Date(active.date).toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });

  return (
    <section id="news" className="py-24 relative animated-bg">
      <div className="hex-grid absolute inset-0 opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-indigo-600/10 blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium">
            <Newspaper className="w-4 h-4" />
            Latest News & Projects
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Stay Updated With <span className="gradient-text">Jomwanjes</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Announcements, recent launches, and live project embeds you can explore directly from our website.
          </p>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)] gap-8 items-start">
          {/* List */}
          <div className="space-y-4">
            {items.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleSelect(index)}
                className={`w-full text-left rounded-2xl border transition-all duration-300 px-4 py-4 sm:px-5 sm:py-5 flex gap-3 sm:gap-4 items-start hover:border-emerald-500/60 hover:bg-emerald-500/5 ${
                  index === activeIndex
                    ? 'border-emerald-500/70 bg-emerald-500/10 shadow-lg shadow-emerald-500/20'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="mt-1">
                  {item.type === 'project' ? (
                    <Globe2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Newspaper className="w-5 h-5 text-emerald-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold tracking-wide">
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {new Date(item.date).toLocaleDateString('en-KE', {
                        month: 'short',
                        day: '2-digit',
                        year: '2-digit',
                      })}
                    </span>
                  </div>
                  <div className="text-sm sm:text-[15px] font-semibold text-white mb-1 line-clamp-2">
                    {item.title}
                  </div>
                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Detail / Embed */
          <div className="service-card rounded-3xl p-6 sm:p-8 flex flex-col gap-4 min-h-[260px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-emerald-300 uppercase tracking-[0.2em] mb-1">
                  {active.type === 'project' ? 'PROJECT HIGHLIGHT' : 'COMPANY NEWS'}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
                  {active.title}
                </h3>
                <p className="text-slate-500 text-xs mt-0.5">{formattedDate}</p>
              </div>
              {active.url && (
                <a
                  href={active.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs font-medium hover:bg-emerald-500/25 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Link
                </a>
              )}
            </div>

            <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {active.description}
            </p>

            {active.embedUrl ? (
              <div className="mt-2 rounded-2xl overflow-hidden border border-white/10 bg-black/40 relative group min-h-[180px] sm:min-h-[220px]">
                <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-xs sm:text-sm z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                  <div className="flex flex-col items-center gap-1">
                    <Globe2 className="w-5 h-5" />
                    <span>Live preview of embedded project/website</span>
                  </div>
                </div>
                <iframe
                  src={active.embedUrl}
                  title={active.title}
                  className="w-full h-full border-0 relative z-0"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="mt-2 rounded-2xl border border-dashed border-emerald-500/40 bg-emerald-500/5 p-4 flex items-center gap-3 text-xs sm:text-sm text-emerald-200">
                <div className="w-9 h-9 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <LinkIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold mb-0.5">Ready for your next update</div>
                  <p>
                    You can use this section to post announcements, launch notes, and add iframe embeds for new client projects or portals.
                  </p>
                </div>
              </div>
            )}

            <p className="text-slate-500 text-[11px] mt-2">
              Tip: When you build a new website or system for a client, you can embed it here using a secure URL so visitors can preview your work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
