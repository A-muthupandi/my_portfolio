'use client';

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CommandPalette } from '@/components/ui/CommandPalette';

export function SiteShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    window.addEventListener('open-command-palette', openPalette);
    return () => window.removeEventListener('open-command-palette', openPalette);
  }, [openPalette]);

  return (
    <>
      <ScrollProgress />
      <Navbar onOpenPalette={openPalette} />
      <CommandPalette key={paletteOpen ? 'palette-open' : 'palette-closed'} open={paletteOpen} onClose={closePalette} />
    </>
  );
}
