import { useEffect, useRef, useState } from 'react';
import { Users, Briefcase, Award, Clock } from 'lucide-react';

const stats = [
  { icon: Briefcase, value: 200, suffix: '+', label: 'Projects Delivered', color: 'from-blue-500 to-indigo-600' },
  { icon: Users, value: 50, suffix: '+', label: 'Happy Clients', color: 'from-purple-500 to-pink-600' },
  { icon: Award, value: 5, suffix: '+', label: 'Years Experience', color: 'from-emerald-500 to-teal-600' },
  { icon: Clock, value: 99, suffix: '%', label: 'Uptime Guarantee', color: 'from-orange-500 to-amber-600' },
];

function useCountUp(target: number, duration: number = 2000, started: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return count;
}

function StatCard({ stat, started }: { stat: typeof stats[0]; started: boolean }) {
  const count = useCountUp(stat.value, 2000, started);
  const Icon = stat.icon;

  return (
    <div className="stat-card rounded-2xl p-8 text-center group hover:scale-105 transition-all duration-300">
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="text-4xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk' }}>
        {count}{stat.suffix}
      </div>
      <div className="text-slate-400 text-sm">{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-indigo-900/20 to-purple-900/20" />
      <div className="section-divider mb-0" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Trusted by Businesses <span className="gradient-text">Across Kenya</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} started={started} />
          ))}
        </div>
      </div>
      <div className="section-divider mt-0" />
    </section>
  );
}
