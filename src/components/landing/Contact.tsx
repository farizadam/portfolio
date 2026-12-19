'use client';

import { heroConfig, socialLinks } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from '../common/Container';
import { TrackedLink } from '../common/TrackedLink';
import ArrowRight from '../svgs/ArrowRight';
import { Button } from '../ui/button';

export default function Contact() {
  const { email } = heroConfig;

  return (
    <Container id="contact" className="py-12 sm:py-16">
      <div className="border-border bg-card relative overflow-hidden rounded-2xl border px-6 py-10 sm:px-12 sm:py-14">
        {/* Accent glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-amber-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 size-64 rounded-full bg-amber-500/[0.07] blur-3xl"
        />

        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-muted-foreground flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase">
              <span aria-hidden className="h-px w-5 bg-amber-500" />
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Let&apos;s build something together.
            </h2>
            <p className="text-muted-foreground mt-4 text-[15px] leading-relaxed sm:text-lg">
              Have a product to ship, an API to harden, or a team that needs a
              full stack developer? I usually reply within a day.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <Button
              asChild
              size="lg"
              track={{
                name: 'button_click',
                data: { buttonId: 'contact_cta', section: 'contact' },
              }}
            >
              <Link href="/contact">
                Send a message
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <TrackedLink
              href={`mailto:${email}`}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              track={{
                name: 'email_click',
                data: { location: 'contact_section' },
              }}
            >
              {email}
            </TrackedLink>
            <div className="flex items-center gap-1">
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
                      location: 'contact_section',
                    },
                  }}
                >
                  <span className="block size-[18px]">{link.icon}</span>
                </TrackedLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
