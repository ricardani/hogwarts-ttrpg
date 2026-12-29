import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Moon,
  MoreHorizontal,
  ScrollText,
  Sparkles,
  Sun,
  Swords,
  Trophy,
  UserPlus,
  X,
} from 'lucide-react';
import { useI18n } from '../i18n/LanguageContext';
import { useTheme } from '../i18n/ThemeContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const scrollByRoute = useRef<Record<string, number>>({});

  // Save the scroll position of the page being left (in the capture phase, before the
  // router swaps pages and resets scroll), then restore the target page's position.
  const saveScroll = () => {
    scrollByRoute.current[location.pathname] = window.scrollY;
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      window.scrollTo(0, scrollByRoute.current[location.pathname] ?? 0),
    );
    return () => cancelAnimationFrame(frame);
  }, [location.pathname]);

  const navItems = [
    { to: '/', label: t.nav.sheet, icon: <ScrollText size={18} /> },
    { to: '/create', label: t.nav.create, icon: <UserPlus size={18} /> },
    { to: '/spells', label: t.nav.spells, icon: <Sparkles size={18} /> },
    { to: '/moves', label: t.nav.moves, icon: <Swords size={18} /> },
    { to: '/quidditch', label: t.nav.quidditch, icon: <Trophy size={18} /> },
    { to: '/reference', label: t.nav.reference, icon: <BookOpen size={18} /> },
  ];

  const mobilePrimary = [navItems[0], navItems[2], navItems[3], navItems[4]];
  const mobileSecondary = [navItems[1], navItems[5]];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Modern Header */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'var(--bg-header)',
          borderColor: 'rgba(212, 170, 76, 0.35)',
          color: 'var(--ink-on-dark)',
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <Link
            to="/"
            className="flex flex-col min-w-0 no-underline hover:no-underline"
            style={{ color: 'var(--ink-on-dark)' }}
          >
            <span className="font-display font-bold text-sm sm:text-lg tracking-wide truncate">
              {t.appTitle}
            </span>
            <span className="hidden sm:block text-[11px] opacity-75 truncate">
              {t.appSubtitle}
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 h-9 rounded-lg text-xs font-semibold border border-amber-300/30 hover:border-amber-300/70 transition cursor-pointer"
              title={theme === 'lumos' ? 'Nox (Dark)' : 'Lumos (Light)'}
              aria-label="Toggle theme"
            >
              {theme === 'lumos' ? <Moon size={14} /> : <Sun size={14} />}
              <span className="hidden sm:inline">{theme === 'lumos' ? 'Nox' : 'Lumos'}</span>
            </button>

            <div
              className="inline-flex h-9 rounded-lg overflow-hidden border border-amber-300/40"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                  lang === 'en' ? 'bg-amber-400 text-stone-950' : 'text-stone-200 hover:bg-white/10'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('pt-PT')}
                className={`px-2.5 text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                  lang === 'pt-PT' ? 'bg-amber-400 text-stone-950' : 'text-stone-200 hover:bg-white/10'
                }`}
              >
                PT
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation (Narrator /narrator intentionally unlinked) */}
        <nav
          aria-label="Main navigation"
          className="hidden md:block border-t border-white/10 bg-black/20"
        >
          <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClickCapture={saveScroll}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition no-underline hover:no-underline ${
                    isActive
                      ? 'bg-[#841f1f] text-white shadow-sm'
                      : 'text-stone-200/85 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-24 md:pb-8">
        {children}
      </main>

      <footer
        className="hidden md:block border-t py-4 px-6 text-center text-xs"
        style={{
          borderColor: 'var(--border-hairline)',
          color: 'var(--ink-muted)',
        }}
      >
        {t.disclaimer}
      </footer>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-lg"
        style={{
          backgroundColor: 'var(--bg-header)',
          borderColor: 'rgba(212, 170, 76, 0.3)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        <div className="grid grid-cols-5 h-16">
          {mobilePrimary.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClickCapture={saveScroll}
              onClick={() => setMoreOpen(false)}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[10px] font-semibold px-1 no-underline hover:no-underline transition ${
                  isActive ? 'text-amber-300' : 'text-stone-300/80'
                }`
              }
            >
              {item.icon}
              <span className="truncate max-w-full">{item.label.split(' ')[0]}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setMoreOpen((p) => !p)}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold px-1 cursor-pointer ${
              moreOpen ? 'text-amber-300' : 'text-stone-300/80'
            }`}
          >
            {moreOpen ? <X size={18} /> : <MoreHorizontal size={18} />}
            <span>{lang === 'pt-PT' ? 'Mais' : 'More'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Up Sheet for Secondary Pages */}
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-xs flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full rounded-t-2xl p-4 pb-20 border-t flex flex-col gap-2"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {mobileSecondary.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClickCapture={saveScroll}
                onClick={() => setMoreOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold no-underline ${
                    isActive ? 'bg-[#841f1f] text-white' : ''
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
            <p className="text-[11px] text-center pt-2 m-0" style={{ color: 'var(--ink-muted)' }}>
              {t.disclaimer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
