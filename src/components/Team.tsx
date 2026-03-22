import { Github, Linkedin, Twitter } from 'lucide-react';

const team = [
  {
    name: 'Joseph Mwaura Njenga',
    role: 'Founder & CEO',
    dept: 'Leadership',
    emoji: '👨‍💼',
    bio: 'Visionary leader driving Africa\'s digital revolution with AI and innovative tech solutions.',
    skills: ['Strategic Vision', 'AI Leadership', 'Business Development'],
    color: 'from-indigo-500 to-purple-600',
    isCeo: true,
  },
  {
    name: 'Amina Hassan',
    role: 'Lead Frontend Developer',
    dept: 'Engineering',
    emoji: '👩‍💻',
    bio: 'Expert in crafting beautiful, responsive React applications with exceptional user experiences.',
    skills: ['React', 'TypeScript', 'UI/UX'],
    color: 'from-pink-500 to-rose-600',
  },
  {
    name: 'David Kiprotich',
    role: 'Full-Stack Developer',
    dept: 'Engineering',
    emoji: '👨‍💻',
    bio: 'Specialized in building robust backend systems and seamless API integrations.',
    skills: ['Node.js', 'Python', 'AWS'],
    color: 'from-blue-500 to-cyan-600',
  },
  {
    name: 'Grace Wanjiku',
    role: 'UI/UX Designer',
    dept: 'Design',
    emoji: '👩‍🎨',
    bio: 'Creating stunning visual identities and user experiences that captivate and convert.',
    skills: ['Figma', 'Branding', 'Motion'],
    color: 'from-violet-500 to-purple-700',
  },
  {
    name: 'Brian Otieno',
    role: 'AI Engineer',
    dept: 'AI & Innovation',
    emoji: '🤖',
    bio: 'Pioneering AI music generation and intelligent automation systems for businesses.',
    skills: ['ML/AI', 'Python', 'TensorFlow'],
    color: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Sophia Kamau',
    role: 'Digital Marketing Lead',
    dept: 'Marketing',
    emoji: '📈',
    bio: 'Driving organic growth and brand visibility through data-driven SEO and marketing strategies.',
    skills: ['SEO', 'Google Ads', 'Analytics'],
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Michael Ndung\'u',
    role: 'Systems Architect',
    dept: 'Engineering',
    emoji: '⚙️',
    bio: 'Designing scalable management systems and automation workflows for enterprise clients.',
    skills: ['DevOps', 'Docker', 'Cloud'],
    color: 'from-red-500 to-rose-600',
  },
  {
    name: 'Linda Cherono',
    role: 'Client Success Manager',
    dept: 'Operations',
    emoji: '🌟',
    bio: 'Ensuring every client receives exceptional support and achieves their digital goals.',
    skills: ['Support', 'Strategy', 'Relations'],
    color: 'from-sky-500 to-blue-600',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/40 to-transparent pointer-events-none" />
      <div className="hex-grid absolute inset-0 opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium">
            <span>👥</span>
            Meet the Team
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            The <span className="gradient-text">Brilliant Minds</span> Behind JT
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A passionate team of innovators, designers, and engineers united by a mission to transform Africa's digital landscape.
          </p>
        </div>

        {/* CEO Featured */}
        <div className="mb-10">
          {team.filter(m => m.isCeo).map(member => (
            <div key={member.name} className="team-card rounded-3xl p-8 max-w-3xl mx-auto backdrop-blur-sm" style={{ boxShadow: '0 0 50px rgba(139,92,246,0.15)' }}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-5xl shadow-2xl`}>
                    {member.emoji}
                  </div>
                  <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
                    CEO
                  </div>
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-2xl font-bold text-white mb-0.5" style={{ fontFamily: 'Space Grotesk' }}>{member.name}</h3>
                  <p className="text-purple-400 font-medium mb-1">{member.role}</p>
                  <p className="text-slate-500 text-xs mb-3 uppercase tracking-wider">{member.dept}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    {member.skills.map(s => (
                      <span key={s} className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/25 text-purple-300 text-xs font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {team.filter(m => !m.isCeo).map((member) => (
            <div key={member.name} className="team-card rounded-2xl p-6 text-center group backdrop-blur-sm">
              {/* Avatar */}
              <div className="relative mb-4 inline-block">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-3xl shadow-lg mx-auto group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                  {member.emoji}
                </div>
              </div>

              <h3 className="text-base font-bold text-white mb-0.5" style={{ fontFamily: 'Space Grotesk' }}>{member.name}</h3>
              <p className="text-purple-400 text-xs font-medium mb-0.5">{member.role}</p>
              <p className="text-slate-600 text-xs uppercase tracking-wider mb-3">{member.dept}</p>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">{member.bio}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 justify-center mb-4">
                {member.skills.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs">{s}</span>
                ))}
              </div>

              {/* Social links */}
              <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {[Linkedin, Twitter, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-purple-500/30 transition-all duration-300">
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
