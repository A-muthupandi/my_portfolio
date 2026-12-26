'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { profile } from '@/data/portfolio';
import { useTheme } from '@/components/providers/ThemeProvider';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const commands = [
  { label: 'Go to introduction', href: '#hero', keywords: 'home introduction' },
  { label: 'Go to highlights', href: '#highlights', keywords: 'education award' },
  { label: 'Go to about', href: '#about', keywords: 'bio learning' },
  { label: 'Go to skills', href: '#skills', keywords: 'tools technology capabilities' },
  { label: 'Go to projects', href: '#projects', keywords: 'work portfolio games utilities' },
  { label: 'Go to achievements', href: '#achievements', keywords: 'milestones hackathon profiles' },
  { label: 'Go to contact', href: '#contact', keywords: 'email hire freelance' },
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const listId = useId();
  const { toggleTheme } = useTheme();
  const matches = commands.filter((command) => `${command.label} ${command.keywords}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowDown') { event.preventDefault(); setSelected((value) => Math.min(value + 1, matches.length - 1)); }
      if (event.key === 'ArrowUp') { event.preventDefault(); setSelected((value) => Math.max(value - 1, 0)); }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input, a[href]')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [matches.length, onClose, open]);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        window.dispatchEvent(new Event('open-command-palette'));
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  if (!open) return null;

  const choose = (href: string) => {
    onClose();
    window.location.hash = href;
  };

  return (
    <div className="palette-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="command-palette" role="dialog" aria-modal="true" aria-labelledby="palette-title" ref={dialogRef}>
        <h2 className="sr-only" id="palette-title">Quick navigation</h2>
        <input
          ref={inputRef}
          className="palette-input"
          type="search"
          placeholder="Search sections and actions…"
          aria-label="Search commands"
          aria-controls={listId}
          value={query}
          onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
          onKeyDown={(event) => { if (event.key === 'Enter' && matches[selected]) choose(matches[selected].href); }}
        />
        <div className="palette-list" id={listId} role="listbox" aria-label="Sections">
          {matches.map((command, index) => (
            <button className="palette-item" type="button" role="option" aria-selected={selected === index} key={command.href} onMouseEnter={() => setSelected(index)} onClick={() => choose(command.href)}>
              {command.label}<span aria-hidden="true">↵</span>
            </button>
          ))}
          {matches.length === 0 ? <p className="palette-empty">No matching sections.</p> : null}
        </div>
        <div className="palette-actions">
          <button type="button" onClick={() => { toggleTheme(); onClose(); }}>Toggle theme</button>
          <a href={`mailto:${profile.email}`} onClick={onClose}>Email Muthu</a>
        </div>
      </div>
    </div>
  );
}
