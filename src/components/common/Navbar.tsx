'use client';

import { heroConfig } from '@/config/Hero';
import { navbarConfig } from '@/config/Navbar';
import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';

import Container from './Container';
import { ThemeToggleButton } from './ThemeSwitch';
import { TrackedLink } from './TrackedLink';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="border-border/70 bg-background/80 sticky top-0 z-30 border-b backdrop-blur-md">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 text-sm font-bold tracking-tight transition-opacity hover:opacity-70"
            aria-label="Home"
          >
            {heroConfig.name}
            <span className="text-amber-500">.</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 text-sm font-medium sm:flex"
          >
            {navbarConfig.navItems
              .filter((item) => item.href !== '/')
              .map((item) => {
                const active = isActive(item.href);
                return (
                  <TrackedLink
                    key={item.label}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-md px-3 py-1.5 transition-colors duration-200',
                      active
                        ? 'bg-accent text-foreground'
                        : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                    )}
                    track={{
                      name: 'button_click',
                      data: { buttonId: item.label, section: 'navbar' },
                    }}
                  >
                    {item.label}
                  </TrackedLink>
                );
              })}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggleButton
              className="text-muted-foreground hover:text-foreground"
              variant="circle"
              start="top-right"
              blur
            />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="text-muted-foreground hover:bg-accent hover:text-foreground inline-flex size-9 items-center justify-center rounded-md transition-colors sm:hidden"
            >
              {menuOpen ? (
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-border mt-3 grid grid-cols-2 gap-1 border-t pt-3 text-sm font-medium sm:hidden"
          >
            {navbarConfig.navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <TrackedLink
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2.5 transition-colors',
                    active
                      ? 'bg-accent text-foreground'
                      : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                  )}
                  track={{
                    name: 'button_click',
                    data: { buttonId: item.label, section: 'navbar_mobile' },
                  }}
                >
                  {item.label}
                </TrackedLink>
              );
            })}
          </nav>
        )}
      </Container>
    </header>
  );
}
