import { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Wanjiru',
    role: 'CEO, Sonia Fashions',
    emoji: '👩',
    rating: 5,
    text: 'Jomwanjes Technologies transformed our business completely. Our eCommerce site with M-Pesa integration tripled our sales within 3 months. Joseph and his team are absolutely brilliant!',
    location: 'Nairobi, Kenya',
  },
  {
    name: 'James Kariuki',
    role: 'Director, Safari Adventures Kenya',
    emoji: '🧑',
    rating: 5,
    text: 'The website they built for us is world-class. The AI chatbot handles 80% of our booking inquiries automatically. Best tech investment we\'ve ever made.',
    location: 'Mombasa, Kenya',
  },
  {
    name: 'Dr. Aisha Mohamed',
    role: 'Founder, HealthFirst Clinic',
    emoji: '👩',
    rating: 5,
    text: 'Our patient management system is outstanding. Jomwanjes delivered a system that exceeded all our expectations on time and within budget. Highly professional team!',
    location: 'Kisumu, Kenya',
  },
  {
    name: 'Peter Kamau',
    role: 'Marketing Director, TechBridge Africa',
    emoji: '🧑',
    rating: 5,
    text: 'The AI music they generated for our corporate events and advertisements is incredible. Unique, professional, and perfectly tailored to our brand identity.',
    location: 'Nairobi, Kenya',
  },
  {
    name: 'Grace Atieno',
    role: 'Owner, Urban Bites Restaurant',
    emoji: '👩',
    rating: 5,
    text: 'From zero online presence to ranking on Google\'s first page in 4 months! The SEO optimization and website design they delivered is phenomenal.',
    location: 'Nakuru, Kenya',
  },
  {
    name: 'Robert Mutua',
    role: 'CEO, LogiTrack Solutions',
    emoji: '🧑',
    rating: 5,
    text: 'The logistics management system has completely automated our operations. What used to take 5 staff members now runs automatically. ROI in the first month!',
    location: 'Thika, Kenya',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = (idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/15 via-transparent to-purple-900/15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm font-medium">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            Client Reviews
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from the businesses we've transformed.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className={`max-w-3xl mx-auto mb-12 transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <div className="testimonial-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Quote icon */}
            <div className="absolute top-6 left-8 text-purple-500/20">
              <Quote className="w-16 h-16" />
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }, (_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-xl text-slate-200 leading-relaxed mb-8 italic relative z-10">
              "{testimonials[current].text}"
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg">
                {testimonials[current].emoji}
              </div>
              <div className="text-left">
                <div className="text-white font-bold">{testimonials[current].name}</div>
                <div className="text-purple-400 text-sm">{testimonials[current].role}</div>
                <div className="text-slate-500 text-xs">{testimonials[current].location}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button
            onClick={() => goTo((current - 1 + testimonials.length) % testimonials.length)}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-purple-500/30 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === current ? 'w-8 h-3 bg-purple-500' : 'w-3 h-3 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => goTo((current + 1) % testimonials.length)}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-purple-500/30 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              onClick={() => goTo(idx)}
              className={`testimonial-card rounded-2xl p-6 cursor-pointer relative overflow-hidden transition-all duration-300 ${
                idx === current ? 'border-purple-500/50 shadow-lg shadow-purple-500/20 scale-[1.02]' : ''
              }`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }, (_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">"{t.text}"</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xl flex-shrink-0">
                  {t.emoji}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
