import { footerConfig } from '@/config/Footer';
import { heroConfig, socialLinks } from '@/config/Hero';
import { navbarConfig } from '@/config/Navbar';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from './Container';
import { TrackedLink } from './TrackedLink';

const moreLinks = [
  { label: 'Writing', href: '/blog' },
  { label: 'Setup', href: '/setup' },
  { label: 'Gears', href: '/gears' },
  { label: 'Journey', href: '/journey' },
];

export default function Footer() {
  return (
    <footer className="border-border bg-card/40 border-t">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="text-sm font-bold tracking-tight transition-opacity hover:opacity-70"
            >
              {heroConfig.name}
              <span className="text-amber-500">.</span>
            </Link>
            <p className="text-muted-foreground mt-2 max-w-xs text-sm leading-relaxed">
              {footerConfig.text}{' '}
              <b className="text-foreground/80 font-semibold">
                {footerConfig.developer}
              </b>
              . Full stack developer based in {heroConfig.location}.
            </p>
            <div className="mt-4 flex items-center gap-1">
              {socialLinks.map((link) => (
                <TrackedLink
                  key={link.name}
                  href={link.href}
                  aria-label={link.name}
                  className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-lg p-2 transition-colors"
                  track={{
                    name: 'external_link_click',
                    data: {
                      url: link.href,
                      text: link.name,
                      location: 'footer',
                    },
                  }}
                >
                  <span className="block size-4">{link.icon}</span>
                </TrackedLink>
              ))}
            </div>
          </div>

          <nav aria-label="Site" className="text-sm">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Explore
            </p>
            <ul className="mt-3 space-y-2">
              {navbarConfig.navItems.map((item) => (
                <li key={item.label}>
                  <TrackedLink
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    track={{
                      name: 'button_click',
                      data: { buttonId: item.label, section: 'footer' },
                    }}
                  >
                    {item.label}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More" className="text-sm">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              More
            </p>
            <ul className="mt-3 space-y-2">
              {moreLinks.map((item) => (
                <li key={item.label}>
                  <TrackedLink
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    track={{
                      name: 'button_click',
                      data: { buttonId: item.label, section: 'footer' },
                    }}
                  >
                    {item.label}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-border text-muted-foreground mt-8 flex flex-col gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {footerConfig.developer}.{' '}
            {footerConfig.copyright}
          </p>
          <a
            href="#main-content"
            className="hover:text-foreground underline-offset-4 transition-colors hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
