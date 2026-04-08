'use client';

import { useTheme } from '@/hooks/useTheme';

interface ButlerProps {
  state?: 'idle' | 'listening' | 'thinking' | 'responding' | 'executing';
  size?: 'large' | 'medium' | 'small';
  message?: string;
  className?: string;
}

export function Butler({ state = 'idle', size = 'medium', message, className = '' }: ButlerProps) {
  const { theme } = useTheme();
  const c = theme.colors;

  const sizeClasses = {
    large: 'w-32 h-32',
    medium: 'w-20 h-20',
    small: 'w-10 h-10',
  };

  const stateClasses = {
    idle: 'animate-breathe',
    listening: 'animate-listen',
    thinking: 'animate-think',
    responding: 'animate-breathe',
    executing: 'animate-glow',
  };

  const innerSize = {
    large: 96,
    medium: 56,
    small: 28,
  };

  const s = innerSize[size];

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div
        className={`${sizeClasses[size]} rounded-full relative ${stateClasses[state]}`}
        style={{
          background: `radial-gradient(circle, ${c.butlerCore}40 0%, ${c.butlerGlow} 50%, transparent 70%)`,
          boxShadow: `0 0 30px ${c.butlerGlow}, 0 0 60px ${c.butlerGlow}50`,
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle at 40% 35%, ${c.butlerCore}90, ${c.butlerCore}40, transparent)`,
            margin: size === 'large' ? '20%' : size === 'medium' ? '18%' : '15%',
          }}
        />
        <svg viewBox={`0 0 ${s} ${s}`} className="absolute inset-0 w-full h-full">
          {Array.from({ length: size === 'large' ? 8 : size === 'medium' ? 5 : 3 }).map((_, i) => (
            <circle
              key={i}
              className="animate-particle"
              cx={s * 0.3 + Math.random() * s * 0.4}
              cy={s * 0.3 + Math.random() * s * 0.4}
              r={size === 'large' ? 3 : 2}
              fill={c.butlerParticles}
              style={{ animationDelay: `${i * 0.5}s`, animationDuration: `${3 + i * 0.5}s` }}
            />
          ))}
        </svg>
      </div>
      {message && size !== 'small' && (
        <div
          className="text-sm max-w-64 text-center px-3 py-2 rounded-xl animate-fade-in"
          style={{ color: c.text, background: c.surface }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
