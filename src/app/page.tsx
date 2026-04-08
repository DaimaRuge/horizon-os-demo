'use client';

import { useState, useCallback } from 'react';
import { ThemeProvider, useTheme } from '@/hooks/useTheme';
import { TopBar } from '@/components/TopBar';
import { Navigation } from '@/components/Navigation';
import { HomeDashboard } from '@/components/Dashboard';
import { SpacesPage } from '@/components/SpacesPage';
import { ScenesPage } from '@/components/ScenesPage';
import { TravelPage } from '@/components/TravelPage';
import { MusicPage, VideoPage } from '@/components/MediaPages';
import { VitalsPage } from '@/components/VitalsPage';
import { SystemPage } from '@/components/SystemPage';

function AppShell() {
  const { theme } = useTheme();
  const [activeModule, setActiveModule] = useState('home');

  const handleNavigate = useCallback((id: string) => {
    setActiveModule(id);
  }, []);

  const renderContent = () => {
    switch (activeModule) {
      case 'home': return <HomeDashboard />;
      case 'spaces': return <SpacesPage />;
      case 'scenes': return <ScenesPage />;
      case 'travel': return <TravelPage />;
      case 'music': return <MusicPage />;
      case 'video': return <VideoPage />;
      case 'vitals': return <VitalsPage />;
      case 'system': return <SystemPage />;
      default: return <HomeDashboard />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col" style={{ background: theme.gradient }}>
      <TopBar butlerState="idle" butlerMessage="Ready for sunset at camp" />
      <main className="flex-1 overflow-hidden flex flex-col">
        {renderContent()}
      </main>
      <Navigation activeModule={activeModule} onNavigate={handleNavigate} />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
