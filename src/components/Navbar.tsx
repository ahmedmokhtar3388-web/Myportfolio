import { useState } from 'react';
import { Menu, X, ArrowUpLeft, ArrowUpRight, Languages } from 'lucide-react';
import { OWNER_INFO, type Lang } from '../data/projects';
import { SITE_COPY } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = SITE_COPY[lang];
  const isRtl = lang === 'ar';

  const navLinks = [
    { href: '#home', label: copy.nav.home },
    { href: '#projects', label: copy.nav.projects },
    { href: '#services', label: copy.nav.services },
    { href: '#process', label: copy.nav.process },
    { href: '#contact', label: copy.nav.contact },
  ];

  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-sm font-bold text-slate-100 transition-colors hover:text-blue-400 whitespace-nowrap shrink-0 sm:text-base"
        >
          <span className="hidden sm:inline">
            {isRtl ? OWNER_INFO.brandMark : OWNER_INFO.brandMarkEn}
          </span>
          <span className="sm:hidden">
            {isRtl ? OWNER_INFO.shortName : OWNER_INFO.shortNameEn}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label={copy.nav.mainNavAria}
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-blue-500 transition-transform duration-200 group-hover:scale-x-100 ${
                  isRtl ? 'origin-right' : 'origin-left'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={copy.nav.langToggleAria}
            data-testid="lang-toggle"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors duration-150 hover:border-blue-500/60 hover:bg-slate-800 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm"
          >
            <Languages className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
            <span>{copy.nav.langToggleLabel}</span>
          </button>

          <a
            href={OWNER_INFO.plainWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] sm:inline-flex sm:text-sm"
          >
            <span>{copy.nav.cta}</span>
            <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? copy.nav.closeMenuAria : copy.nav.openMenuAria}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 transition-colors hover:bg-slate-900 hover:text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={copy.nav.mobileNavAria}
          className="border-t border-slate-800 bg-[#090D16] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-slate-800/70">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-slate-200 transition-colors hover:text-blue-400"
              >
                <span>{link.label}</span>
                <ArrowIcon className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            ))}
            <a
              href={OWNER_INFO.plainWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-400 sm:hidden"
            >
              <span>{copy.nav.cta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
