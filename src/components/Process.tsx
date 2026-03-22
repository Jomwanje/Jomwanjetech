import { MessageSquare, Search, Code2, Rocket, HeartHandshake } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Discovery Call',
    desc: 'We start with a free consultation to understand your business goals, vision, and technical requirements.',
    color: 'from-blue-500 to-indigo-600',
    num: '01',
  },
  {
    icon: Search,
    title: 'Research & Planning',
    desc: 'We deep-dive into your industry, competition, and target market to craft a winning digital strategy.',
    color: 'from-purple-500 to-violet-700',
    num: '02',
  },
  {
    icon: Code2,
    title: 'Design & Build',
    desc: 'Our team crafts stunning designs and builds robust, scalable solutions with modern technologies.',
    color: 'from-pink-500 to-rose-600',
    num: '03',
  },
  {
    icon: Rocket,
    title: 'Launch & Deploy',
    desc: 'We rigorously test, optimize, and launch your project with a smooth, zero-downtime deployment.',
    color: 'from-amber-500 to-orange-600',
    num: '04',
  },
  {
    icon: HeartHandshake,
    title: 'Support & Grow',
    desc: 'Post-launch support, monitoring, and continuous improvements to help you scale and succeed.',
    color: 'from-green-500 to-emerald-600',
    num: '05',
  },
];

export default function Process() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/10 via-transparent to-purple-900/10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium">
            <Rocket className="w-4 h-4" />
            How We Work
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A battle-tested, streamlined process that ensures every project delivers exceptional results on time.
          </p>
        </div>

        {/* Steps — Desktop horizontal */}
        <div className="hidden lg:flex items-start gap-0 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="flex-1 flex flex-col items-center relative">
                {/* Connector line */}
                {idx < steps.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-indigo-500/20 z-0" />
                )}

                {/* Step icon */}
                <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl mb-4 group hover:scale-110 transition-transform duration-300`}
                  style={{ boxShadow: `0 8px 24px rgba(99,102,241,0.3)` }}>
                  <Icon className="w-7 h-7 text-white" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 border border-purple-500/50 flex items-center justify-center text-xs font-bold text-purple-300">
                    {idx + 1}
                  </div>
                </div>

                <h3 className="text-white font-bold text-base mb-2 text-center" style={{ fontFamily: 'Space Grotesk' }}>{step.title}</h3>
                <p className="text-slate-400 text-xs text-center leading-relaxed px-2">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Steps — Mobile vertical */}
        <div className="lg:hidden space-y-4 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="service-card rounded-2xl p-5 flex gap-4 items-start">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-lg relative`}>
                  <Icon className="w-6 h-6 text-white" />
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-900 border border-purple-500/50 flex items-center justify-center text-xs font-bold text-purple-300">
                    {idx + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1" style={{ fontFamily: 'Space Grotesk' }}>{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-violet-600/30" />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(99,102,241,0.2) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(139,92,246,0.2) 0%, transparent 60%)'
          }} />
          <div className="relative z-10 p-10 md:p-16 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk' }}>
              Ready to <span className="gradient-text">Transform</span> Your Business?
            </h3>
            <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
              Join 200+ successful businesses that trust Jomwanjes Technologies to power their digital growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="btn-primary px-8 py-4 rounded-xl text-white font-semibold shadow-xl shadow-purple-900/40">
                Start Your Project Today
              </a>
              <a href="#services" className="btn-outline px-8 py-4 rounded-xl text-white font-semibold">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
