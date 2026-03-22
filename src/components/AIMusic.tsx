import { useState } from 'react';
import { Music, Play, Pause, Download, Sparkles } from 'lucide-react';

const genres = [
  { name: 'Afrobeat', emoji: '🎺', color: 'from-amber-500 to-orange-600' },
  { name: 'Gospel', emoji: '🎹', color: 'from-blue-500 to-indigo-600' },
  { name: 'Hip-Hop', emoji: '🎤', color: 'from-purple-500 to-violet-700' },
  { name: 'Bongo', emoji: '🥁', color: 'from-green-500 to-emerald-700' },
  { name: 'Classical', emoji: '🎻', color: 'from-rose-500 to-pink-700' },
  { name: 'Electronic', emoji: '🎧', color: 'from-cyan-500 to-blue-700' },
  { name: 'Genge', emoji: '🎵', color: 'from-red-500 to-rose-700' },
  { name: 'R&B', emoji: '🎸', color: 'from-violet-500 to-purple-700' },
];

const features = [
  { icon: '🎼', title: 'Custom Compositions', desc: 'Unique tracks tailored to your brand, mood, or event theme.' },
  { icon: '⚡', title: 'Fast Delivery', desc: 'Receive your custom tracks within 24-72 hours, professionally mastered.' },
  { icon: '©️', title: 'Royalty-Free', desc: 'Full ownership and license to use your music across all platforms.' },
  { icon: '🌍', title: 'Any Genre', desc: 'From Afrobeat to Classical — we generate music in any style globally.' },
];

const sampleTracks = [
  { title: 'Nairobi Nights', genre: 'Afrobeat', duration: '3:42', bpm: 128, color: 'from-amber-500 to-orange-600' },
  { title: 'Digital Sunrise', genre: 'Electronic', duration: '4:15', bpm: 140, color: 'from-cyan-500 to-blue-600' },
  { title: 'Safari Dreams', genre: 'Classical', duration: '2:58', bpm: 72, color: 'from-rose-500 to-pink-600' },
  { title: 'Urban Gospel', genre: 'Gospel', duration: '5:10', bpm: 96, color: 'from-blue-500 to-indigo-600' },
];

export default function AIMusic() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-transparent to-indigo-900/20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/8 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm font-medium">
            <Music className="w-4 h-4" />
            AI Music Studio
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Professional <span className="gradient-text">AI Music</span> Generation
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Revolutionizing African music production with AI. Get professionally crafted music for your brand, event, film, or content — in any genre.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Visual / Genre selector */}
          <div className="space-y-8">
            {/* Music visualizer */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-violet-900/40 to-indigo-900/40 border border-purple-500/30 p-8">
              <div className="absolute top-4 right-4 flex items-center gap-2 text-xs text-purple-400">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                AI Studio Active
              </div>

              {/* Waveform visual */}
              <div className="flex items-end justify-center gap-1 h-32 mb-6">
                {Array.from({ length: 40 }, (_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-t from-purple-600 to-violet-400 rounded-sm opacity-80"
                    style={{
                      width: '6px',
                      height: `${Math.sin(i * 0.5) * 50 + Math.random() * 40 + 20}%`,
                      animation: `musicWave ${0.8 + Math.random() * 0.8}s ease-in-out infinite`,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>

              <div className="text-center space-y-2">
                <div className="text-white font-bold text-xl">
                  {selectedGenre ? `Generating ${selectedGenre} track...` : 'Select a Genre Below'}
                </div>
                <div className="text-slate-400 text-sm">
                  {selectedGenre ? 'Your AI-generated track is being composed' : 'Choose your preferred music style'}
                </div>
              </div>
            </div>

            {/* Genre selector */}
            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Choose Genre</h3>
              <div className="grid grid-cols-4 gap-3">
                {genres.map((genre) => (
                  <button
                    key={genre.name}
                    onClick={() => setSelectedGenre(genre.name === selectedGenre ? null : genre.name)}
                    className={`p-3 rounded-xl border transition-all duration-300 text-center ${
                      selectedGenre === genre.name
                        ? `bg-gradient-to-br ${genre.color} border-transparent shadow-lg text-white`
                        : 'bg-white/5 border-white/10 hover:border-purple-500/40 hover:bg-white/10 text-slate-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{genre.emoji}</div>
                    <div className="text-xs font-medium">{genre.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Features + Sample Tracks */}
          <div className="space-y-8">
            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((f) => (
                <div key={f.title} className="service-card rounded-xl p-4">
                  <div className="text-3xl mb-2">{f.icon}</div>
                  <div className="text-white font-semibold text-sm mb-1">{f.title}</div>
                  <div className="text-slate-500 text-xs leading-relaxed">{f.desc}</div>
                </div>
              ))}
            </div>

            {/* Sample Tracks */}
            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">Sample Tracks</h3>
              <div className="space-y-3">
                {sampleTracks.map((track, idx) => (
                  <div key={track.title} className="service-card rounded-xl p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${track.color} flex items-center justify-center flex-shrink-0`}>
                      <Music className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-medium text-sm truncate">{track.title}</div>
                      <div className="text-slate-500 text-xs">{track.genre} · {track.bpm} BPM · {track.duration}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setPlayingTrack(playingTrack === idx ? null : idx)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          playingTrack === idx
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-slate-400 hover:bg-purple-500/30 hover:text-white'
                        }`}
                      >
                        {playingTrack === idx ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>
                      <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-400 hover:bg-indigo-500/30 hover:text-white transition-all duration-300">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="btn-primary block text-center py-4 rounded-xl text-white font-semibold shadow-lg shadow-purple-900/40"
            >
              <Sparkles className="w-5 h-5 inline-block mr-2" />
              Order Custom AI Music
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
