import { Check, Star, Zap, Crown } from 'lucide-react';

const plans = [
  {
    icon: Zap,
    name: 'Starter',
    price: 'KSh 30,000',
    usd: '~$230',
    period: 'one-time',
    description: 'Perfect for startups and small businesses making their online debut.',
    color: 'from-blue-500 to-indigo-600',
    features: [
      '1–3 Pages Website',
      'Mobile Responsive',
      'Basic Contact Form',
      'Basic SEO Setup',
      'Social Media Links',
      '1 Month Free Support',
      'SSL Certificate',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    icon: Star,
    name: 'Business Pro',
    price: 'KSh 35,000',
    usd: '~$270',
    period: 'one-time',
    description: 'The ultimate package for growing businesses ready to dominate online.',
    color: 'from-purple-500 to-violet-700',
    features: [
      '1–5 Pages Website',
      'SEO Optimized',
      'Blog Setup',
      'Social Media Integration',
      'Google Analytics',
      'Speed Optimization',
      '3 Months Support',
      'Contact Form + WhatsApp',
    ],
    cta: 'Most Popular',
    popular: true,
  },
  {
    icon: ShoppingCart,
    name: 'Online Store',
    price: 'KSh 50,000',
    usd: '~$385',
    period: 'one-time',
    description: 'Full-featured eCommerce store with M-Pesa and complete management tools.',
    color: 'from-pink-500 to-rose-600',
    features: [
      '80+ Products',
      'WooCommerce Setup',
      'M-Pesa Enabled',
      'Inventory Management',
      'Order Tracking',
      'Email Notifications',
      'Customer Accounts',
      '6 Months Support',
    ],
    cta: 'Launch Store',
    popular: false,
  },
  {
    icon: Crown,
    name: 'Enterprise AI',
    price: 'Custom',
    usd: 'Contact Us',
    period: 'tailored',
    description: 'Full-stack digital transformation with AI music, management systems, and automation.',
    color: 'from-amber-500 to-orange-600',
    features: [
      'All Business Pro Features',
      'AI Music Generation',
      'Custom Management System',
      'Business Automation',
      'AI Chatbot Integration',
      'Dedicated Support Team',
      'Monthly Analytics Report',
      'Unlimited Revisions',
    ],
    cta: 'Get Custom Quote',
    popular: false,
  },
];

function ShoppingCart({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative animated-bg">
      <div className="hex-grid absolute inset-0 opacity-40 pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
            <Star className="w-4 h-4" />
            Pricing Plans
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Affordable packages designed for Kenyan businesses and global clients. No hidden fees, no surprises.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`pricing-card rounded-2xl p-6 flex flex-col relative overflow-hidden ${plan.popular ? 'featured' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-violet-400 to-purple-600" />
                )}
                {plan.popular && (
                  <div className="absolute -top-0 right-4 px-3 py-1 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-xs font-bold rounded-b-lg shadow-lg">
                    POPULAR
                  </div>
                )}

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk' }}>{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-5 leading-relaxed">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className={`text-3xl font-bold gradient-text`}>{plan.price}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{plan.usd} · {plan.period}</div>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    plan.popular
                      ? 'btn-primary text-white shadow-lg shadow-purple-500/30'
                      : 'btn-outline text-white'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <p className="text-center text-slate-500 text-sm mt-8">
          All prices are inclusive of setup. Need something custom?{' '}
          <a href="#contact" className="text-purple-400 hover:text-purple-300 underline">Let's talk →</a>
        </p>
      </div>
    </section>
  );
}
