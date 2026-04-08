'use client';

import { useTheme } from '@/hooks/useTheme';
import { GlassCard } from './Dashboard';

export function MusicPage() {
  const { theme } = useTheme();
  const c = theme.colors;

  const playlists = [
    { name: 'Sunset Highway', desc: 'Golden hour road trip vibes', icon: '🌅' },
    { name: 'Campfire Sessions', desc: 'Acoustic warmth for the evening', icon: '🔥' },
    { name: 'Lakeside Morning', desc: 'Gentle wake-up ambience', icon: '🏔' },
    { name: 'Desert Drive', desc: 'Open road energy', icon: '🏜' },
    { name: 'Sleep Under Stars', desc: 'Deep relaxation & ambient', icon: '✨' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="text-xl font-bold" style={{ color: c.text }}>Music</div>

      {/* Now Playing */}
      <GlassCard style={{ background: c.accentDim, borderColor: c.accent }}>
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl flex items-center justify-center text-4xl" style={{ background: c.surface }}>
            🎵
          </div>
          <div className="flex-1">
            <div className="text-lg font-semibold" style={{ color: c.text }}>Golden Hour</div>
            <div className="text-sm" style={{ color: c.textMuted }}>Sunset Highway Playlist</div>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex-1 h-1 rounded-full" style={{ background: c.surface }}>
                <div className="h-1 rounded-full" style={{ width: '45%', background: c.accent }} />
              </div>
              <span className="text-xs" style={{ color: c.textMuted }}>2:15 / 4:52</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: c.surface }}>⏮</button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: c.accent, color: '#000' }}>⏸</button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: c.surface }}>⏭</button>
          </div>
        </div>
      </GlassCard>

      {/* Ambient Playlists */}
      <div>
        <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Ambient Soundscapes</div>
        <div className="grid grid-cols-3 gap-3">
          {playlists.map((pl) => (
            <GlassCard key={pl.name} className="cursor-pointer hover:scale-[1.02] transition-transform">
              <div className="text-3xl mb-2">{pl.icon}</div>
              <div className="text-sm font-medium" style={{ color: c.text }}>{pl.name}</div>
              <div className="text-xs" style={{ color: c.textMuted }}>{pl.desc}</div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VideoPage() {
  const { theme } = useTheme();
  const c = theme.colors;

  const content = [
    { title: 'RV Life: Full-Time Adventures', type: 'Series', icon: '🏕' },
    { title: 'National Parks Explorer', type: 'Documentary', icon: '🏔' },
    { title: 'Campfire Cooking S2', type: 'Series', icon: '🍳' },
    { title: 'Route 66 Road Trip', type: 'Movie', icon: '🛣' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="text-xl font-bold" style={{ color: c.text }}>Video</div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-lg text-xs" style={{ background: c.accent, color: '#000' }}>🎬 Movie Night</button>
          <button className="px-3 py-1.5 rounded-lg text-xs" style={{ background: c.surface, color: c.text }}>📡 Cast</button>
        </div>
      </div>

      {/* Featured */}
      <GlassCard className="min-h-[200px] flex items-end p-6" style={{ background: `linear-gradient(135deg, ${c.accentDim}, ${c.surface})` }}>
        <div>
          <div className="text-xs font-medium mb-1" style={{ color: c.accent }}>FEATURED</div>
          <div className="text-2xl font-bold" style={{ color: c.text }}>Continue Watching</div>
          <div className="text-sm mt-1" style={{ color: c.textMuted }}>RV Life: Full-Time Adventures — S2 E5</div>
          <button className="mt-3 px-4 py-2 rounded-xl text-sm font-medium" style={{ background: c.accent, color: '#000' }}>
            ▶ Resume
          </button>
        </div>
      </GlassCard>

      {/* Content Grid */}
      <div>
        <div className="text-sm font-semibold mb-3" style={{ color: c.text }}>Recommended</div>
        <div className="grid grid-cols-2 gap-3">
          {content.map((item) => (
            <GlassCard key={item.title} className="cursor-pointer hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl" style={{ background: c.surface }}>
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: c.text }}>{item.title}</div>
                  <div className="text-xs" style={{ color: c.textMuted }}>{item.type}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
