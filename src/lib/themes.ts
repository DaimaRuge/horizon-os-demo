export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: {
    bg: string;
    surface: string;
    surfaceHover: string;
    card: string;
    cardBorder: string;
    text: string;
    textMuted: string;
    accent: string;
    accentGlow: string;
    accentDim: string;
    navBg: string;
    navActive: string;
    statusOk: string;
    statusWarn: string;
    statusError: string;
    butlerGlow: string;
    butlerCore: string;
    butlerParticles: string;
  };
  gradient: string;
}

export const themes: Record<string, Theme> = {
  'western-road': {
    id: 'western-road',
    name: 'Western Road',
    description: 'Desert highways, golden sunsets',
    colors: {
      bg: '#1a0f0a',
      surface: 'rgba(45, 30, 20, 0.7)',
      surfaceHover: 'rgba(60, 40, 25, 0.8)',
      card: 'rgba(50, 35, 22, 0.6)',
      cardBorder: 'rgba(180, 120, 60, 0.25)',
      text: '#f5e6d3',
      textMuted: 'rgba(245, 230, 211, 0.6)',
      accent: '#e8943a',
      accentGlow: 'rgba(232, 148, 58, 0.4)',
      accentDim: 'rgba(232, 148, 58, 0.15)',
      navBg: 'rgba(20, 12, 8, 0.85)',
      navActive: '#e8943a',
      statusOk: '#4ade80',
      statusWarn: '#fbbf24',
      statusError: '#f87171',
      butlerGlow: 'rgba(232, 148, 58, 0.3)',
      butlerCore: '#e8943a',
      butlerParticles: 'rgba(232, 148, 58, 0.6)',
    },
    gradient: 'linear-gradient(135deg, #1a0f0a 0%, #2d1e14 40%, #1a0f0a 100%)',
  },
  'lakeside-glow': {
    id: 'lakeside-glow',
    name: 'Lakeside Glow',
    description: 'Mountain lakes at dawn',
    colors: {
      bg: '#0a1628',
      surface: 'rgba(20, 35, 55, 0.7)',
      surfaceHover: 'rgba(25, 45, 70, 0.8)',
      card: 'rgba(22, 40, 60, 0.6)',
      cardBorder: 'rgba(100, 160, 200, 0.2)',
      text: '#e0f0ff',
      textMuted: 'rgba(224, 240, 255, 0.6)',
      accent: '#5ba8d4',
      accentGlow: 'rgba(91, 168, 212, 0.4)',
      accentDim: 'rgba(91, 168, 212, 0.15)',
      navBg: 'rgba(8, 16, 30, 0.85)',
      navActive: '#5ba8d4',
      statusOk: '#4ade80',
      statusWarn: '#fbbf24',
      statusError: '#f87171',
      butlerGlow: 'rgba(91, 168, 212, 0.3)',
      butlerCore: '#5ba8d4',
      butlerParticles: 'rgba(91, 168, 212, 0.6)',
    },
    gradient: 'linear-gradient(135deg, #0a1628 0%, #142340 40%, #0a1628 100%)',
  },
  'mountain-mist': {
    id: 'mountain-mist',
    name: 'Mountain Mist',
    description: 'Alpine forests, foggy mornings',
    colors: {
      bg: '#0f1a14',
      surface: 'rgba(22, 35, 28, 0.7)',
      surfaceHover: 'rgba(30, 45, 35, 0.8)',
      card: 'rgba(25, 40, 30, 0.6)',
      cardBorder: 'rgba(100, 160, 120, 0.2)',
      text: '#e0f0e6',
      textMuted: 'rgba(224, 240, 230, 0.6)',
      accent: '#7db88a',
      accentGlow: 'rgba(125, 184, 138, 0.4)',
      accentDim: 'rgba(125, 184, 138, 0.15)',
      navBg: 'rgba(10, 18, 14, 0.85)',
      navActive: '#7db88a',
      statusOk: '#4ade80',
      statusWarn: '#fbbf24',
      statusError: '#f87171',
      butlerGlow: 'rgba(125, 184, 138, 0.3)',
      butlerCore: '#7db88a',
      butlerParticles: 'rgba(125, 184, 138, 0.6)',
    },
    gradient: 'linear-gradient(135deg, #0f1a14 0%, #1a2d20 40%, #0f1a14 100%)',
  },
  'ocean-breeze': {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    description: 'Pacific coastline, sea spray',
    colors: {
      bg: '#0a1420',
      surface: 'rgba(18, 30, 45, 0.7)',
      surfaceHover: 'rgba(22, 38, 55, 0.8)',
      card: 'rgba(20, 35, 50, 0.6)',
      cardBorder: 'rgba(80, 140, 180, 0.2)',
      text: '#dceef8',
      textMuted: 'rgba(220, 238, 248, 0.6)',
      accent: '#3ea8c8',
      accentGlow: 'rgba(62, 168, 200, 0.4)',
      accentDim: 'rgba(62, 168, 200, 0.15)',
      navBg: 'rgba(8, 14, 24, 0.85)',
      navActive: '#3ea8c8',
      statusOk: '#4ade80',
      statusWarn: '#fbbf24',
      statusError: '#f87171',
      butlerGlow: 'rgba(62, 168, 200, 0.3)',
      butlerCore: '#3ea8c8',
      butlerParticles: 'rgba(62, 168, 200, 0.6)',
    },
    gradient: 'linear-gradient(135deg, #0a1420 0%, #142838 40%, #0a1420 100%)',
  },
  'morning-forest': {
    id: 'morning-forest',
    name: 'Morning Forest',
    description: 'Dewy forest trails, first light',
    colors: {
      bg: '#141a0f',
      surface: 'rgba(28, 35, 22, 0.7)',
      surfaceHover: 'rgba(35, 45, 28, 0.8)',
      card: 'rgba(30, 40, 24, 0.6)',
      cardBorder: 'rgba(140, 180, 80, 0.2)',
      text: '#f0f5e0',
      textMuted: 'rgba(240, 245, 224, 0.6)',
      accent: '#a8c840',
      accentGlow: 'rgba(168, 200, 64, 0.4)',
      accentDim: 'rgba(168, 200, 64, 0.15)',
      navBg: 'rgba(12, 16, 8, 0.85)',
      navActive: '#a8c840',
      statusOk: '#4ade80',
      statusWarn: '#fbbf24',
      statusError: '#f87171',
      butlerGlow: 'rgba(168, 200, 64, 0.3)',
      butlerCore: '#a8c840',
      butlerParticles: 'rgba(168, 200, 64, 0.6)',
    },
    gradient: 'linear-gradient(135deg, #141a0f 0%, #202d18 40%, #141a0f 100%)',
  },
  'sunset-glow': {
    id: 'sunset-glow',
    name: 'Sunset Glow',
    description: 'Campsite evening, fire warmth',
    colors: {
      bg: '#1a0f18',
      surface: 'rgba(35, 22, 32, 0.7)',
      surfaceHover: 'rgba(45, 28, 40, 0.8)',
      card: 'rgba(40, 25, 35, 0.6)',
      cardBorder: 'rgba(200, 100, 140, 0.2)',
      text: '#f5e0ee',
      textMuted: 'rgba(245, 224, 238, 0.6)',
      accent: '#e06080',
      accentGlow: 'rgba(224, 96, 128, 0.4)',
      accentDim: 'rgba(224, 96, 128, 0.15)',
      navBg: 'rgba(16, 10, 14, 0.85)',
      navActive: '#e06080',
      statusOk: '#4ade80',
      statusWarn: '#fbbf24',
      statusError: '#f87171',
      butlerGlow: 'rgba(224, 96, 128, 0.3)',
      butlerCore: '#e06080',
      butlerParticles: 'rgba(224, 96, 128, 0.6)',
    },
    gradient: 'linear-gradient(135deg, #1a0f18 0%, #2d1a28 40%, #1a0f18 100%)',
  },
};

export const themeIds = Object.keys(themes);
export type ThemeId = keyof typeof themes;
