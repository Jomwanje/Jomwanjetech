import { Zap, Mail, Phone, MapPin, ArrowUpRight, Heart } from 'lucide-react';

const services = [
  'Website Design', 'eCommerce Setup', 'AI Music Generation', 'Management Systems',
  'Business Automation', 'Mobile App Dev', 'SEO Optimization', 'Cloud & DevOps',
];

const company = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Team', href: '#team' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#' },
  { label: 'Careers', href: '#' },
];



export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Zap className="w-5 h-5 text-white" fill="white" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-none" style={{ fontFamily: 'Space Grotesk' }}>JOMWANJES</div>
                <div className="text-purple-400 text-xs font-medium tracking-widest">TECHNOLOGIES</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Innovating Africa's digital future with world-class web solutions, AI-powered music, management systems, and intelligent automation.
            </p>
            <div className="space-y-2.5">
              <a href="mailto:jomwanjegachui@gmail.com" className="flex items-center gap-2 text-slate-400 text-sm hover:text-purple-300 transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" />
                jomwanjegachui@gmail.com
              </a>
              <a href="tel:+254717065073" className="flex items-center gap-2 text-slate-400 text-sm hover:text-purple-300 transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                +254 717 065 073
              </a>
              <span className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Nairobi, Kenya
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s}>
                  <a href="#services" className="text-slate-400 text-sm hover:text-purple-300 transition-colors flex items-center gap-1 group">
                    <span className="w-1 h-1 rounded-full bg-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {company.map(c => (
                <li key={c.label}>
                  <a href={c.href} className="text-slate-400 text-sm hover:text-purple-300 transition-colors flex items-center gap-1 group">
                    <span className="w-1 h-1 rounded-full bg-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Subscribe to our newsletter for tech tips, industry news, and exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email..."
                className="chat-input flex-1 px-3 py-2.5 rounded-lg text-sm min-w-0"
              />
              <button className="btn-primary px-3 py-2.5 rounded-lg text-white flex-shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social icons */}
            <div className="flex gap-2 mt-5">
              {[
                { emoji: '📘', href: 'https://www.facebook.com/josephnjenga254', label: 'Facebook' },
                { emoji: '📺', href: 'https://www.youtube.com/@Josephnjenga254', label: 'YouTube' },
                { emoji: '🎵', href: 'https://www.tiktok.com/@Jomwanjesproduction', label: 'TikTok' },
                { emoji: '💬', href: 'https://wa.me/254717065073', label: 'WhatsApp' },
                { emoji: '✉️', href: 'mailto:jomwanjegachui@gmail.com', label: 'Email' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  aria-label={item.label}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-purple-500/20 hover:border-purple-500/40 transition-all duration-300 text-base"
                >
                  {item.emoji}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider" />

        {/* Bottom */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
            <span>© {currentYear} Jomwanjes Technologies.</span>
            <span>All rights reserved.</span>
            <span>·</span>
            <span className="text-purple-400">CEO: Joseph Mwaura Njenga</span>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400 mx-1 animate-pulse" /> in Nairobi, Kenya 🇰🇪
          </div>
        </div>
      </div>
    </footer>
  );
}
