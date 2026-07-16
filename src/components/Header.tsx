'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { usePortfolioSettings } from '@/components/SettingsProvider';
import { navigation } from '@/data/data';
import { themes, type ThemeId } from '@/config/theme';

export type PortfolioTabId = 'home' | 'works' | 'skills' | 'contact';

interface HeaderProps {
  activeTab?: PortfolioTabId;
  onTabChange?: (tab: PortfolioTabId) => void;
}

const hrefToTab = (href: string): PortfolioTabId => {
  if (href === '/works') return 'works';
  if (href === '/skills') return 'skills';
  if (href === '/contact') return 'contact';
  return 'home';
};

const visibleNavigation = navigation;

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);
  const { autoGrid, themeId, toggleAutoGrid, setThemeId } = usePortfolioSettings();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!settingsOpen) return undefined;

    const handlePointerDown = (event: PointerEvent) => {
      if (!settingsRef.current?.contains(event.target as Node)) {
        setSettingsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [settingsOpen]);

  const isActive = (href: string) => {
    if (activeTab) return hrefToTab(href) === activeTab;
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };
  const isHome = pathname === '/' || Boolean(onTabChange);
  const handleTabClick = (link: (typeof navigation)[number]) => {
    const tab = hrefToTab(link.href);
    onTabChange?.(tab);
    setMobileOpen(false);
    setMobileSettingsOpen(false);
  };

  const scrollThemes = (direction: 'left' | 'right', containerId: string) => {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.scrollBy({
      left: direction === 'left' ? -140 : 140,
      behavior: 'smooth',
    });
  };

  const renderSettingsControls = (themeScrollId: string) => (
    <>
      <div className="settings-row">
        <div className="min-w-0">
          <p className="mono-label text-sm font-bold leading-tight text-foreground">Animations</p>
          <p className="mt-1 text-xs font-medium leading-snug text-muted-foreground">
            Turn off if rendering feels slow.
          </p>
        </div>
        <button
          className="toggle-btn"
          data-active={autoGrid}
          onClick={toggleAutoGrid}
          aria-pressed={autoGrid}
          aria-label={`${autoGrid ? 'Disable' : 'Enable'} animations`}
        >
          <span className="toggle-btn-state">{autoGrid ? 'On' : 'Off'}</span>
          <span />
        </button>
      </div>

      <div className="pt-2">
        <p className="mono-label mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Theme
        </p>

        <div className="relative flex items-center">
          <button
            onClick={() => scrollThemes('left', themeScrollId)}
            className="
              absolute left-0 z-20
              flex h-7 w-7 items-center justify-center
              rounded-full border
              bg-[var(--card)]
              backdrop-blur-xl
              transition-all duration-300
              hover:scale-110
            "
            style={{
              borderColor: 'var(--border)',
            }}
          >
            <span className="text-sm text-foreground">&lt;</span>
          </button>

          <div
            id={themeScrollId}
            className="
              flex gap-3 overflow-x-auto
              scroll-smooth px-10 py-1
              scrollbar-none
            "
          >
            {(Object.keys(themes) as ThemeId[]).map((id) => {
              const theme = themes[id];
              const active = themeId === id;

              return (
                <button
                  key={id}
                  onClick={() => setThemeId(id)}
                  aria-label={`Use ${theme.label} theme`}
                  title={theme.label}
                  className="
                    relative flex-shrink-0
                    transition-all duration-500
                  "
                  style={{
                    transform: active ? 'scale(1.12)' : 'scale(1)',
                  }}
                >
                  {active && (
                    <span
                      className="
                        absolute inset-[-4px]
                        rounded-full animate-pulse
                      "
                      style={{
                        background: `
                          radial-gradient(
                            circle,
                            ${theme.primary}55 0%,
                            transparent 70%
                          )
                        `,
                      }}
                    />
                  )}

                  <div
                    className="
                      relative h-11 w-11 rounded-full
                      border transition-all duration-300
                    "
                    style={{
                      background: `
                        linear-gradient(
                          135deg,
                          ${theme.primary},
                          ${theme.accent}
                        )
                      `,
                      borderColor: active ? theme.primary : 'rgba(255,255,255,0.08)',

                      boxShadow: active ? `0 0 20px ${theme.primary}66` : 'none',
                    }}
                  />

                  {active && (
                    <div
                      className="
                        absolute inset-0 rounded-full
                        border-2
                      "
                      style={{
                        borderColor: theme.foreground,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scrollThemes('right', themeScrollId)}
            className="
              absolute right-0 z-20
              flex h-7 w-7 items-center justify-center
              rounded-full border
              bg-[var(--card)]
              backdrop-blur-xl
              transition-all duration-300
              hover:scale-110
            "
            style={{
              borderColor: 'var(--border)',
            }}
          >
            <span className="text-sm text-foreground">&gt;</span>
          </button>
        </div>

        <div className="mt-4 text-center">
          <p
            className="text-xs font-semibold tracking-wide"
            style={{
              color: themes[themeId].primary,
            }}
          >
            {themes[themeId].label}
          </p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[260] flex justify-start px-4 pt-5 sm:justify-center">
        <div className="flex max-w-[calc(100vw-1.5rem)] items-center gap-2">
          <button
            className={`hamburger-btn mobile-menu-btn sm:hidden${mobileOpen ? ' is-open' : ''}`}
            onClick={() => {
              setMobileOpen((current) => !current);
              if (mobileOpen) setMobileSettingsOpen(false);
            }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>

          <nav
            className="nav-pill hidden max-w-[calc(100vw-4.75rem)] items-center gap-1 overflow-hidden px-2 py-2 sm:flex"
            style={{
              transition: 'box-shadow 0.3s ease',
              boxShadow: scrolled
                ? '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px color-mix(in srgb, var(--primary) 20%, transparent)'
                : 'none',
            }}
          >
            <div className="hidden items-center gap-2 pl-1 pr-3 md:flex">
              <AppLogo size={28} />
            </div>

            <div className="nav-scroll hidden items-center gap-1 overflow-x-auto scrollbar-none sm:flex">
              {visibleNavigation.map((link) =>
                onTabChange ? (
                  <button
                    key={link.href}
                    type="button"
                    className={`nav-link whitespace-nowrap${isHome ? ' block' : ' hidden sm:block'}${isActive(link.href) ? ' active' : ''}`}
                    onClick={() => handleTabClick(link)}
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`nav-link whitespace-nowrap${isHome ? ' block' : ' hidden sm:block'}${isActive(link.href) ? ' active' : ''}`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </nav>

          <div className="relative hidden sm:block" ref={settingsRef}>
            <button
              className="gear-btn"
              aria-label="Open settings"
              aria-expanded={settingsOpen}
              onClick={() => setSettingsOpen((current) => !current)}
            >
              <Icon name="Cog6ToothIcon" size={18} className="text-muted-foreground" />
            </button>

            {settingsOpen && (
              <div className="settings-popover animate-tab-in">
                {renderSettingsControls('theme-scroll-desktop')}
              </div>
            )}
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-nav sm:hidden animate-tab-in">
          <div className="mb-4 mt-14 flex items-center gap-2">
            <AppLogo size={36} />
            <span className="text-lg font-bold text-foreground">Nikhil A Mathew</span>
          </div>

          {visibleNavigation.map((link) =>
            onTabChange ? (
              <button
                key={link.href}
                type="button"
                className={`mobile-nav-link${isActive(link.href) ? ' active' : ''}`}
                onClick={() => handleTabClick(link)}
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`mobile-nav-link${isActive(link.href) ? ' active' : ''}`}
                onClick={() => {
                  setMobileOpen(false);
                }}
              >
                {link.label}
              </Link>
            )
          )}

          <div className="mobile-settings-accordion">
            <button
              type="button"
              className="mobile-settings-trigger mobile-nav-link"
              onClick={() => setMobileSettingsOpen((current) => !current)}
              aria-expanded={mobileSettingsOpen}
            >
              <span>Settings</span>
              <Icon
                name="ChevronDownIcon"
                size={18}
                className={`transition-transform ${mobileSettingsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileSettingsOpen && (
              <div className="mobile-settings-panel animate-tab-in">
                {renderSettingsControls('theme-scroll-mobile')}
              </div>
            )}
          </div>

          <p className="mt-auto max-w-[18rem] pb-8 pt-8 text-center text-xs font-medium leading-relaxed text-muted-foreground opacity-55">
            Note: While the mobile version is solid, the desktop experience truly shines.
          </p>
        </div>
      )}
    </>
  );
}
