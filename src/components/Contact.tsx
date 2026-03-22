import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'info@jomwanjes.co.ke',
    sub: 'We reply within 2 hours',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Phone,
    title: 'Call / WhatsApp',
    value: '+254 700 000 000',
    sub: 'Mon-Sat, 8AM - 8PM',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: MapPin,
    title: 'Our Office',
    value: 'Nairobi, Kenya',
    sub: 'CBD, Westlands Area',
    color: 'from-purple-500 to-violet-700',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    value: 'Mon - Sat',
    sub: '8:00 AM — 8:00 PM EAT',
    color: 'from-amber-500 to-orange-600',
  },
];

const services = [
  'Website Design', 'eCommerce Store', 'AI Music Generation', 'Management System',
  'Business Automation', 'SEO & Marketing', 'Mobile App', 'Other'
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', budget: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative animated-bg">
      <div className="hex-grid absolute inset-0 opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-purple-600/8 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
            <MessageSquare className="w-4 h-4" />
            Contact Us
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Get in touch with us and we'll turn your vision into digital reality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="service-card rounded-2xl p-5 group">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-slate-400 text-xs mb-1">{info.title}</div>
                    <div className="text-white font-semibold text-sm">{info.value}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{info.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* Map placeholder */}
            <div className="service-card rounded-2xl overflow-hidden h-48 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-purple-900/40" />
              <div className="absolute inset-0 opacity-40 grid-overlay" />
              <div className="relative text-center">
                <MapPin className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Nairobi, Kenya</div>
                <div className="text-slate-400 text-sm">Westlands, CBD Area</div>
                <div className="text-purple-400 text-xs mt-1 animate-pulse">📍 Find us on Maps →</div>
              </div>
            </div>

             {/* Social Links */}
              <div className="service-card rounded-2xl p-6">
                <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'WhatsApp / Call', emoji: '💬', color: 'from-green-500 to-emerald-600', href: 'https://wa.me/254717065073' },
                    { name: 'Facebook', emoji: '📘', color: 'from-blue-500 to-blue-700', href: 'https://www.facebook.com/josephnjenga254' },
                    { name: 'YouTube', emoji: '📺', color: 'from-red-500 to-rose-700', href: 'https://www.youtube.com/@Josephnjenga254' },
                    { name: 'TikTok', emoji: '🎵', color: 'from-pink-500 to-rose-600', href: 'https://www.tiktok.com/@Jomwanjesproduction' },
                    { name: 'Email', emoji: '✉️', color: 'from-indigo-500 to-blue-700', href: 'mailto:jomwanjegachui@gmail.com' },
                  ].map(social => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${social.color} text-white text-sm font-medium hover:scale-105 transition-transform duration-300 shadow-lg`}
                    >
                    <span>{social.emoji}</span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="service-card rounded-3xl p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-green-500/30 mx-auto">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Sent! 🎉</h3>
                <p className="text-slate-400 max-w-sm">
                  Thank you for reaching out to Jomwanjes Technologies! Our team will get back to you within 2 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', budget: '', message: '' }); }}
                  className="btn-primary px-6 py-3 rounded-xl text-white font-semibold mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
                  Get a Free Quote
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="chat-input w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="chat-input w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+254 717 065 073"
                      className="chat-input w-full px-4 py-3 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Service Needed *</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="chat-input w-full px-4 py-3 rounded-xl text-sm appearance-none"
                    >
                      <option value="" disabled>Select a service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-sm mb-2">Budget Range</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="chat-input w-full px-4 py-3 rounded-xl text-sm appearance-none"
                  >
                    <option value="">Select budget range</option>
                    <option>Under KSh 30,000</option>
                    <option>KSh 30,000 – 50,000</option>
                    <option>KSh 50,000 – 100,000</option>
                    <option>KSh 100,000 – 250,000</option>
                    <option>KSh 250,000+</option>
                    <option>Let's Discuss</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-sm mb-2">Project Details *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your project, goals, and timeline..."
                    className="chat-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message & Get Free Quote
                    </>
                  )}
                </button>

                <p className="text-slate-500 text-xs text-center">
                  🔒 Your information is secure. We never share your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
