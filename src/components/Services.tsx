import { useState } from 'react';
import {
  Globe, ShoppingCart, Zap, Shield, Search, Music, Settings, Bot,
  Smartphone, Database, Cloud, BarChart3, Palette, Code2, ArrowRight, Check
} from 'lucide-react';

const serviceCategories = [
  { id: 'web', label: 'Web & Design' },
  { id: 'ai', label: 'AI Solutions' },
  { id: 'systems', label: 'Systems' },
  { id: 'marketing', label: 'Marketing' },
];

const services = [
  {
    category: 'web',
    icon: Globe,
    title: 'Website Design & Development',
    description: 'Beautiful, responsive websites built with cutting-edge technology. From sleek landing pages to complex web applications.',
    features: ['Mobile-First Design', 'Custom WordPress & React', 'Speed Optimized', 'Cross-browser Compatible'],
    color: 'from-blue-500 to-indigo-600',
    glowColor: 'rgba(99,102,241,0.3)',
  },
  {
    category: 'web',
    icon: ShoppingCart,
    title: 'eCommerce Solutions',
    description: 'Launch your online store with full M-Pesa integration, WooCommerce, and seamless payment gateways tailored for Kenyan businesses.',
    features: ['M-Pesa Integration', 'WooCommerce Setup', 'Inventory Management', 'Order Tracking'],
    color: 'from-purple-500 to-pink-600',
    glowColor: 'rgba(168,85,247,0.3)',
  },
  {
    category: 'web',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Stunning visual identities and user experiences that captivate your audience and drive conversions.',
    features: ['Brand Identity', 'Wireframing', 'Prototype Design', 'Design Systems'],
    color: 'from-pink-500 to-rose-600',
    glowColor: 'rgba(236,72,153,0.3)',
  },
  {
    category: 'web',
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.',
    features: ['React Native', 'iOS & Android', 'Push Notifications', 'Offline Support'],
    color: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(6,182,212,0.3)',
  },
  {
    category: 'ai',
    icon: Music,
    title: 'AI Music Generation',
    description: 'Professional AI-powered music creation for brands, content creators, films, games, and events. Unique compositions tailored to your style.',
    features: ['Custom Compositions', 'Multiple Genres', 'Royalty-Free Tracks', 'Quick Turnaround'],
    color: 'from-violet-500 to-purple-700',
    glowColor: 'rgba(139,92,246,0.4)',
    featured: true,
  },
  {
    category: 'ai',
    icon: Bot,
    title: 'AI Chatbots & Automation',
    description: 'Intelligent chatbots and automated workflows that handle customer service, lead generation, and repetitive tasks 24/7.',
    features: ['WhatsApp Integration', 'Customer Support Bot', 'Lead Qualification', 'Workflow Automation'],
    color: 'from-emerald-500 to-teal-600',
    glowColor: 'rgba(16,185,129,0.3)',
  },
  {
    category: 'ai',
    icon: BarChart3,
    title: 'AI Data Analytics',
    description: 'Turn your business data into actionable insights using machine learning and predictive analytics dashboards.',
    features: ['Data Visualization', 'Predictive Models', 'Real-time Reports', 'Business Intelligence'],
    color: 'from-orange-500 to-amber-600',
    glowColor: 'rgba(245,158,11,0.3)',
  },
  {
    category: 'systems',
    icon: Settings,
    title: 'Management Systems',
    description: 'Custom ERP, CRM, HR, and inventory management systems built specifically for your business workflows.',
    features: ['ERP & CRM Systems', 'HR Management', 'Inventory Control', 'Financial Reporting'],
    color: 'from-sky-500 to-cyan-600',
    glowColor: 'rgba(14,165,233,0.3)',
  },
  {
    category: 'systems',
    icon: Database,
    title: 'Database Solutions',
    description: 'Robust database design, optimization, and management ensuring your data is secure, fast, and reliable.',
    features: ['Database Design', 'Migration Services', 'Performance Tuning', 'Backup Solutions'],
    color: 'from-teal-500 to-green-600',
    glowColor: 'rgba(20,184,166,0.3)',
  },
  {
    category: 'systems',
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure, CI/CD pipelines, and DevOps practices for high-availability applications.',
    features: ['AWS / Azure / GCP', 'Docker & Kubernetes', 'CI/CD Pipelines', '99.9% Uptime'],
    color: 'from-indigo-500 to-blue-700',
    glowColor: 'rgba(99,102,241,0.3)',
  },
  {
    category: 'marketing',
    icon: Search,
    title: 'SEO Optimization',
    description: 'Rank higher on Google and drive organic traffic with our comprehensive SEO strategies tailored for Kenyan and global markets.',
    features: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Monthly Reports'],
    color: 'from-green-500 to-emerald-600',
    glowColor: 'rgba(34,197,94,0.3)',
  },
  {
    category: 'marketing',
    icon: Shield,
    title: 'Maintenance & Security',
    description: 'Keep your website secure and up-to-date with our proactive monitoring, security audits, and regular maintenance services.',
    features: ['Security Audits', 'Regular Updates', 'Uptime Monitoring', 'SSL Certificates'],
    color: 'from-red-500 to-rose-700',
    glowColor: 'rgba(239,68,68,0.3)',
  },
  {
    category: 'marketing',
    icon: Code2,
    title: 'Digital Marketing',
    description: 'Full-spectrum digital marketing including social media management, Google Ads, and content marketing strategies.',
    features: ['Social Media Ads', 'Google Ads', 'Email Marketing', 'Content Strategy'],
    color: 'from-amber-500 to-orange-600',
    glowColor: 'rgba(245,158,11,0.3)',
  },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('web');

  const filtered = services.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 relative animated-bg">
      <div className="hex-grid absolute inset-0 opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
            <Zap className="w-4 h-4" />
            What We Offer
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From digital presence to AI-powered innovation, we deliver end-to-end technology solutions that transform businesses.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {serviceCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`service-card rounded-2xl p-6 group cursor-pointer relative overflow-hidden ${service.featured ? 'md:col-span-1' : ''}`}
                style={service.featured ? { boxShadow: `0 0 40px ${service.glowColor}` } : {}}
              >
                {service.featured && (
                  <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs font-bold">
                    ⭐ Featured
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg transition-transform group-hover:scale-110 duration-300`}
                  style={{ boxShadow: `0 8px 24px ${service.glowColor}` }}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Space Grotesk' }}>
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 mb-6">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="flex items-center gap-2 text-purple-400 text-sm font-medium group-hover:gap-3 transition-all duration-300"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>

                {/* Background glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl pointer-events-none`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
