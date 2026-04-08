'use client';

import { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Butler } from './Butler';
import { GlassCard } from './Dashboard';

interface SceneDef {
  id: string;
  icon: string;
  name: string;
  category: 'essential' | 'lifestyle' | 'safety';
  actions: string[];
}

const scenes: SceneDef[] = [
  { id: 'camp', icon: '⛺', name: 'Camp Setup', category: 'essential', actions: ['Level jacks DOWN', 'Slide-outs EXTEND', 'Door UNLOCK', 'Steps EXTEND', 'Awning OPEN', 'Storage UNLOCK'] },
  { id: 'breakcamp', icon: '🚗', name: 'Break Camp', category: 'essential', actions: ['Jacks UP', 'Door LOCK', 'Steps RETRACT', 'Awning RETRACT', 'Storage LOCK', 'Lights OFF'] },
  { id: 'morning', icon: '🌅', name: 'Good Morning', category: 'essential', actions: ['Bedroom lights ON', 'Morning music play', 'Water pump ON', 'Water heater ON', 'Blinds OPEN', 'AC comfort mode'] },
  { id: 'sleep', icon: '🌙', name: 'Good Night', category: 'essential', actions: ['Lights DIM/OFF', 'Sleep music on', 'Blinds CLOSE', 'AC sleep mode 72°F', 'Inverter OFF', 'Water pump OFF'] },
  { id: 'away', icon: '🔒', name: 'Away Mode', category: 'essential', actions: ['AC OFF', 'All lights OFF', 'Blinds CLOSED', 'Inverter OFF', 'Doors LOCKED'] },
  { id: 'movie', icon: '🎬', name: 'Movie Night', category: 'lifestyle', actions: ['Blinds CLOSED', 'Lights DIM 10%', 'Projector POWER ON', 'Screen DOWN', 'Sound system ON'] },
  { id: 'cooking', icon: '🍳', name: 'Cooking', category: 'lifestyle', actions: ['Kitchen lights ON', 'Range hood ON', 'Ventilation boost'] },
  { id: 'bath', icon: '🚿', name: 'Bath Ready', category: 'lifestyle', actions: ['Water heater ON 120°F', 'Bathroom light ON', 'Exhaust fan ON'] },
  { id: 'reading', icon: '📖', name: 'Reading', category: 'lifestyle', actions: ['Ambient light warm 60%', 'AC quiet mode'] },
  { id: 'outdoor', icon: '☀', name: 'Outdoor Relax', category: 'lifestyle', actions: ['Awning EXTEND', 'Outdoor lights ON', 'Ambient music play'] },
  { id: 'lowbattery', icon: '🔋', name: 'Low Battery', category: 'safety', actions: ['DCDC auto-enable', 'Load shedding notification', 'Reduce AC consumption'] },
  { id: 'rain', icon: '🌧', name: 'Rain Protection', category: 'safety', actions: ['Awning AUTO RETRACT', 'Notify user', 'Close windows alert'] },
  { id: 'freeze', icon: '❄', name: 'Freeze Protection', category: 'safety', actions: ['Anti-freeze system ON', 'Pipe heating activate', 'Notify user'] },
];

export function ScenesPage() {
  const { theme } = useTheme();
  const c = theme.colors;
  const [activeScene, setActiveScene] = useState<string | null>(null);
  const [executing, setExecuting] = useState(false);

  const categories = [
    { id: 'essential', name: 'Essential Scenes', items: scenes.filter(s => s.category === 'essential') },
    { id: 'lifestyle', name: 'Lifestyle Scenes', items: scenes.filter(s => s.category === 'lifestyle') },
    { id: 'safety', name: 'Safety Scenes', items: scenes.filter(s => s.category === 'safety') },
  ];

  const handleExecute = (sceneId: string) => {
    setActiveScene(sceneId);
    setExecuting(true);
    setTimeout(() => setExecuting(false), 3000);
  };

  const activeSceneDef = scenes.find(s => s.id === activeScene);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      <div className="text-xl font-bold" style={{ color: c.text }}>Scenes</div>

      {/* Execution Overlay */}
      {executing && activeSceneDef && (
        <GlassCard style={{ background: c.accentDim, borderColor: c.accent }} className="animate-fade-in">
          <div className="flex items-center gap-4">
            <Butler state="executing" size="medium" />
            <div>
              <div className="text-sm font-semibold" style={{ color: c.accent }}>
                Executing: {activeSceneDef.icon} {activeSceneDef.name}
              </div>
              <div className="flex gap-2 mt-2 flex-wrap">
                {activeSceneDef.actions.map((action, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-lg animate-slide-in"
                    style={{
                      background: c.surface,
                      color: c.text,
                      animationDelay: `${i * 0.2}s`,
                      animationFillMode: 'both',
                    }}
                  >
                    {action}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {categories.map((cat) => (
        <div key={cat.id}>
          <div className="text-sm font-semibold mb-3" style={{ color: c.textMuted }}>{cat.name}</div>
          <div className="grid grid-cols-3 gap-3">
            {cat.items.map((scene) => (
              <button
                key={scene.id}
                onClick={() => handleExecute(scene.id)}
                className="glass-card p-4 text-left transition-all hover:scale-[1.02]"
                style={{
                  background: activeScene === scene.id ? c.accentDim : c.card,
                  borderColor: activeScene === scene.id ? c.accent : c.cardBorder,
                }}
              >
                <div className="text-3xl mb-2">{scene.icon}</div>
                <div className="text-sm font-medium" style={{ color: c.text }}>{scene.name}</div>
                <div className="text-xs mt-1" style={{ color: c.textMuted }}>
                  {scene.actions.length} action{scene.actions.length > 1 ? 's' : ''}
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
