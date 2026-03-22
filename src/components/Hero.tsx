import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, ChevronDown, Sparkles, Code2, Music, Cpu } from 'lucide-react';

const words = ['Web Solutions', 'AI Music', 'Automation', 'Management Systems', 'eCommerce', 'Digital Innovation'];

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Typewriter effect
  useEffect(() => {
    const word = words[currentWord];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === word) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentWord((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(prev =>
          isDeleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1)
        );
      }, isDeleting ? 50 : 100);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentWord]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor(p => !p), 500);
    return () => clearInterval(interval);
  }, []);

  // Canvas particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string; alpha: number }[] = [];
    const colors = ['#6366f1', '#8b5cf6', '#a78bfa', '#06b6d4', '#3b82f6'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = '#6366f1';
            ctx.globalAlpha = (1 - dist / 100) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden animated-bg">
      {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Hex grid overlay */}
      <div className="hex-grid absolute inset-0 pointer-events-none" />

      {/* Radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Kenya's Premier Tech Company</span>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight" style={{ fontFamily: 'Space Grotesk' }}>
                We Build
                <br />
                <span className="gradient-text text-glow">
                  {displayText}
                  <span className={`inline-block w-1 h-14 ml-1 bg-purple-400 align-middle rounded-sm transition-opacity ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
                </span>
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                Jomwanjes Technologies delivers cutting-edge digital solutions — from stunning websites and eCommerce platforms to AI-powered music, intelligent management systems, and business automation.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="btn-primary group flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold text-base shadow-lg shadow-purple-900/40"
              >
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#portfolio"
                className="btn-outline group flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold text-base"
              >
                <Play className="w-4 h-4 fill-purple-400 text-purple-400" />
                View Portfolio
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { value: '200+', label: 'Projects Done' },
                { value: '50+', label: 'Happy Clients' },
                { value: '5+', label: 'Years Experience' },
                { value: '24/7', label: 'Support' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual Orb */}
          <div className="flex items-center justify-center relative lg:justify-end">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-purple-500/20 orbit-ring" style={{ animationDuration: '12s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 shadow-lg shadow-purple-500/50 flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Middle ring */}
              <div className="absolute inset-8 rounded-full border border-indigo-500/25 orbit-ring" style={{ animationDuration: '8s', animationDirection: 'reverse' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 shadow-lg shadow-indigo-500/50 flex items-center justify-center">
                  <Music className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              {/* Inner ring */}
              <div className="absolute inset-16 rounded-full border border-purple-500/30 orbit-ring" style={{ animationDuration: '5s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 shadow-lg shadow-pink-500/50 flex items-center justify-center">
                  <Cpu className="w-3 h-3 text-white" />
                </div>
              </div>

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-purple-600/30 blur-xl scale-150" />
                  <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                    <div className="text-white text-center">
                      <div className="text-xs font-bold tracking-wider">JT</div>
                      <div className="text-xs opacity-80">TECH</div>
                    </div>
                  </div>
                  {/* Pulse rings */}
                  <div className="absolute inset-0 rounded-full border border-purple-400/40 scale-125 pulse-ring" />
                  <div className="absolute inset-0 rounded-full border border-purple-400/20 scale-150 pulse-ring" style={{ animationDelay: '0.5s' }} />
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -left-8 top-8 bg-slate-900/90 border border-purple-500/30 rounded-xl px-3 py-2 shadow-xl backdrop-blur-sm">
                <div className="text-xs text-slate-400">Status</div>
                <div className="text-sm font-semibold text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Online 24/7
                </div>
              </div>

              <div className="absolute -right-8 bottom-12 bg-slate-900/90 border border-indigo-500/30 rounded-xl px-3 py-2 shadow-xl backdrop-blur-sm">
                <div className="text-xs text-slate-400">Projects</div>
                <div className="text-sm font-semibold text-purple-300">200+ Done ✓</div>
              </div>

              <div className="absolute -bottom-4 left-8 bg-slate-900/90 border border-cyan-500/30 rounded-xl px-3 py-2 shadow-xl backdrop-blur-sm">
                <div className="flex items-center gap-1">
                  <div className="music-wave scale-75">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="music-bar" style={{ height: `${Math.random()*60+40}%` }} />
                    ))}
                  </div>
                  <span className="text-xs text-cyan-300 ml-1">AI Music</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
          <span className="text-xs tracking-widest uppercase">Scroll Down</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
