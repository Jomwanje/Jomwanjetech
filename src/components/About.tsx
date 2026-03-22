import { Target, Eye, Heart, Award, Globe } from 'lucide-react';

const values = [
  { icon: Target, title: 'Innovation First', desc: 'We push boundaries using cutting-edge technologies to deliver solutions that are ahead of the curve.', color: 'from-blue-500 to-indigo-600' },
  { icon: Heart, title: 'Client-Centered', desc: 'Your success is our success. We build lasting partnerships, not just transactions.', color: 'from-pink-500 to-rose-600' },
  { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest standards in code quality, design, and client communication.', color: 'from-amber-500 to-orange-600' },
  { icon: Globe, title: 'African Pride', desc: 'Built in Kenya for Africa and the world — we champion African digital innovation globally.', color: 'from-green-500 to-emerald-600' },
];

const milestones = [
  { year: '2019', title: 'Founded', desc: 'Jomwanjes Technologies was established in Nairobi, Kenya.' },
  { year: '2020', title: '50 Clients', desc: 'Reached our first 50 clients milestone during the pandemic era.' },
  { year: '2022', title: 'AI Division', desc: 'Launched our AI Music Generation and Automation services.' },
  { year: '2023', title: '200+ Projects', desc: 'Delivered over 200 successful projects across diverse industries.' },
  { year: '2025', title: 'Enterprise Scale', desc: 'Expanded to enterprise-grade management systems and automation.' },
];

const skills = [
  { name: 'Web Development', percent: 98 },
  { name: 'UI/UX Design', percent: 95 },
  { name: 'eCommerce', percent: 96 },
  { name: 'AI Solutions', percent: 90 },
  { name: 'SEO & Marketing', percent: 92 },
  { name: 'Management Systems', percent: 88 },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative animated-bg">
      <div className="hex-grid absolute inset-0 opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
            <Eye className="w-4 h-4" />
            About Us
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Kenya's <span className="gradient-text">Premier</span> Tech Company
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Jomwanjes Technologies is a forward-thinking technology company based in Nairobi, Kenya. Under the leadership of CEO <strong className="text-purple-300">Joseph Mwaura Njenga</strong>, a Computer Science graduate from <span className="text-purple-300 font-semibold">Kirinyaga University</span>, we've built a reputation for delivering world-class digital solutions that empower businesses across Africa and beyond.
          </p>
        </div>

        {/* CEO Section */}
        <div className="mb-20">
          <div className="service-card rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* CEO Visual */}
              <div className="flex flex-col items-center text-center md:items-start md:text-left">
                <div className="relative mb-6">
                  <div className="w-36 h-36 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 flex items-center justify-center text-6xl shadow-2xl shadow-purple-500/40">
                    👨‍💼
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk' }}>Joseph Mwaura Njenga</h3>
                <p className="text-purple-400 font-medium mb-2">Founder & CEO</p>
                <p className="text-slate-500 text-sm">Jomwanjes Technologies</p>

                <div className="flex gap-3 mt-5">
                  {['💼 LinkedIn', '🐦 Twitter', '📧 Email'].map(s => (
                    <a key={s} href="#contact" className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 text-xs hover:border-purple-500/40 hover:text-purple-300 transition-all duration-300">
                      {s}
                    </a>
                  ))}
                </div>
              </div>

              {/* CEO Bio */}
              <div className="space-y-5">
                <blockquote className="text-xl text-slate-300 leading-relaxed italic border-l-4 border-purple-500 pl-6">
                  "Our mission is to bridge the digital gap in Africa by delivering world-class technology solutions that are accessible, powerful, and transformative."
                </blockquote>
                <p className="text-slate-400 leading-relaxed">
                  Joseph Mwaura Njenga is a visionary entrepreneur and technology leader with a passion for leveraging technology to solve Africa's most pressing challenges. With over 5 years in the tech industry, he has led Jomwanjes Technologies to become one of Kenya's most trusted digital solutions providers.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Under his leadership, the company has expanded from basic web development to offering sophisticated AI solutions, automated management systems, and professional music generation — truly innovating Africa's digital future.
                </p>
                <div className="grid grid-cols-3 gap-4 pt-2">
                  {[
                    { label: 'Tech Expert', icon: '💡' },
                    { label: 'AI Pioneer', icon: '🤖' },
                    { label: 'Mentor', icon: '🎯' },
                  ].map(item => (
                    <div key={item.label} className="text-center p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <div className="text-2xl mb-1">{item.icon}</div>
                      <div className="text-slate-300 text-xs font-medium">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-10" style={{ fontFamily: 'Space Grotesk' }}>
            Our Core <span className="gradient-text">Values</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="service-card rounded-2xl p-6 text-center group">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${val.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-white font-bold mb-2">{val.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skills + Timeline */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills */}
          <div className="service-card rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
              Our <span className="gradient-text">Expertise</span>
            </h3>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-purple-400 font-semibold">{skill.percent}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
                      style={{ width: `${skill.percent}%`, transition: 'width 1.5s ease' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="service-card rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
              Our <span className="gradient-text">Journey</span>
            </h3>
            <div className="relative space-y-6">
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-indigo-500 to-transparent" />
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-4 relative">
                  <div className="relative z-10 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white shadow-lg shadow-purple-500/40">
                    {i + 1}
                  </div>
                  <div className="pt-1 pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-purple-400 text-xs font-bold">{m.year}</span>
                      <span className="text-white font-semibold text-sm">{m.title}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
