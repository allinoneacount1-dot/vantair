'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import SignalAperture from './SignalAperture';

const navLinks = [
  { href: '/technology', label: 'Technology' },
  { href: '/ai-engine', label: 'AI Engine' },
  { href: '/ecosystem', label: 'Ecosystem' },
  { href: '/docs', label: 'Docs' },
  { href: '/community', label: 'Community' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled
            ? 'bg-obsidian/90 backdrop-blur-xl border-b border-white/5 py-4'
            : 'bg-transparent py-6'
          }
        `}
      >
        <div className="container-v flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <SignalAperture size={36} animated={false} />
            <span className="font-display font-bold text-xl tracking-wide text-ivory">
              VANTAIR
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-smoked hover:text-ivory transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/request-access"
              className="ml-4 px-5 py-2 text-sm font-semibold bg-amber text-obsidian rounded-lg hover:brightness-110 transition-all"
            >
              Request Access
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`w-6 h-px bg-ivory transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
            <span className={`w-6 h-px bg-ivory transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 animate-[fadeIn_0.2s_ease-out]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-display font-semibold text-ivory hover:text-amber transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/request-access"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-8 py-3 text-lg font-semibold bg-amber text-obsidian rounded-xl hover:brightness-110 transition-all"
          >
            Request Access
          </Link>
        </div>
      )}
    </>
  );
}
