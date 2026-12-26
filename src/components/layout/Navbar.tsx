'use client';

import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const links = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = ['hero', 'highlights', ...links.map(({ id }) => id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.2, 0.5, 1] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="site-nav section-shell" aria-label="Main navigation">
        <a className="nav-wordmark" href="#hero" onClick={() => setMenuOpen(false)}>
          Muthu Pandi<span aria-hidden="true">.</span>
        </a>
        <div className={`nav-links${menuOpen ? ' nav-links-open' : ''}`} id="primary-navigation">
          {links.map((link) => (
            <a key={link.id} href={link.href} aria-current={activeSection === link.id ? 'true' : undefined} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="palette-trigger" type="button" onClick={onOpenPalette} aria-label="Open quick navigation">
            <span>Quick menu</span><kbd>Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <button
            className="menu-trigger"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
