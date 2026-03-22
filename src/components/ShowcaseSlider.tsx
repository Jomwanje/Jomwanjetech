import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, MonitorPlay } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'Premium Websites & eCommerce',
    subtitle: 'Fast, secure and optimized for Kenyan businesses',
    description:
      'From corporate sites to powerful online stores with M-Pesa integration, we design and develop experiences that convert visitors into loyal customers.',
    tag: 'Web Design & eCommerce',
    image: '/images/jomwanjes-hero-main.jpg',
  },
  {
    id: 2,
    title: 'AI Music Production Studio',
    subtitle: 'Professional, royalty-free tracks for brands and creators',
    description:
      'We use advanced AI to generate custom Afrobeat, Gospel, Hip-Hop, and cinematic soundtracks for adverts, YouTube, podcasts, films, and events.',
    tag: 'AI Music Generation',
    image: '/images/jomwanjes-ai-music.jpg',
  },
  {
    id: 3,
    title: 'Smart Management Systems',
    subtitle: 'ERP, CRM, HR and inventory built for African businesses',
    description:
      'Streamline your operations with tailored management systems that handle finance, staff, inventory, and reporting in one powerful dashboard.',
    tag: 'Management Systems',
    image: '/images/jomwanjes-management.jpg',
  },
  {
    id: 4,
    title: 'Automation & AI Workflows',
    subtitle: 'Let your business run on autopilot 24/7',
    description:
      'We design intelligent automations that handle repetitive tasks, notifications, approvals, and customer journeys across your tools and platforms.',
    tag: 'Automation Systems',
    image: '/images/jomwanjes-automation.jpg',
  },
  {
    id: 5,
    title: 'People, Stories & Impact',
    subtitle: 'Led by CEO Joseph Mwaura Njenga',
    description:
      'Jomwanjes Technologies is powered by a young, ambitious team of Computer Science professionals building solutions for Kenya, Africa, and the world.',
    tag: 'Team & Clients',
    image: '/images/jomwanjes-news-team.jpg',
  },
];

export default function ShowcaseSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  const current = slides[active];

  return (
    <section className="py-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
          <div className="flex-1 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visual Highlights</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white"
              style={{ fontFamily: 'Space Grotesk' }}
            >
              See What <span className="gradient-text">Jomwanjes</span> Delivers
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
              A glimpse into our web solutions, AI music, management systems, and automation projects.
              Real visuals, real impact.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => goTo(active - 1)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-200 hover:bg-purple-500/30 hover:border-purple-500/70 transition-all duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => goTo(active + 1)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-200 hover:bg-purple-500/30 hover:border-purple-500/70 transition-all duration-300"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          {/* Image side */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-2xl min-h-[220px] sm:min-h-[260px] md:min-h-[320px]">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-700 ease-out transform ${
                  index === active
                    ? 'opacity-100 translate-x-0'
                    : index < active
                    ? 'opacity-0 -translate-x-6'
                    : 'opacity-0 translate-x-6'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[11px] font-medium text-slate-200 uppercase tracking-wide">
                    {slide.tag}
                  </span>
                </div>

                {/* Bottom caption */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-slate-200 text-xs uppercase tracking-[0.18em] mb-1">
                      Jomwanjes Technologies
                    </div>
                    <div className="text-white text-sm sm:text-base font-semibold line-clamp-2">
                      {slide.title}
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/20 text-slate-100">
                    <MonitorPlay className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Text side */}
          <div className="service-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs text-purple-300 uppercase tracking-[0.25em]">Now Showing</p>
              <h3
                className="text-xl sm:text-2xl md:text-3xl font-bold text-white"
                style={{ fontFamily: 'Space Grotesk' }}
              >
                {current.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base font-medium">{current.subtitle}</p>
              <p className="text-slate-400 text-sm sm:text-[15px] leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex flex-wrap gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    onClick={() => goTo(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === active
                        ? 'w-8 bg-gradient-to-r from-indigo-500 to-purple-500'
                        : 'w-2.5 bg-white/15 hover:bg-white/35'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/5 border border-white/15 hover:bg-purple-500/25 hover:border-purple-500/60 transition-all duration-300 w-full sm:w-auto"
              >
                View Full Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
