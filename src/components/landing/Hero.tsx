'use client';

import { heroConfig, socialLinks } from '@/config/Hero';
import { MapPin } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';

import Container from '../common/Container';
import { TrackedLink } from '../common/TrackedLink';
import ArrowRight from '../svgs/ArrowRight';
import CV from '../svgs/CV';
import HeroVisual from '../three/HeroVisual';
import { Button } from '../ui/button';

export default function Hero() {
  const {
    name,
    title,
    avatar,
    headline,
    intro,
    introFr,
    location,
    availability,
    now,
    focusAreas,
  } = heroConfig;

  return (
    <section className="border-border relative overflow-hidden border-b">
      {/* Warm ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-12%] size-[30rem] rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-52 left-[-15%] size-[26rem] rounded-full bg-amber-500/[0.06] blur-3xl" />
      </div>

      <Container className="animate-fade-in-blur relative pt-8 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6">
          <div className="min-w-0">
            {/* Identity row */}
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="group relative shrink-0">
                <div className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 opacity-80 blur-[1px] transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative rounded-full bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 p-[2.5px]">
                  <Image
                    src={avatar}
                    alt={`${name} profile photo`}
                    width={120}
                    height={120}
                    className="bg-background ring-background size-20 rounded-full object-cover ring-2 sm:size-[88px]"
                    priority
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-center">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {name}
                </h1>
                <p className="text-foreground/75 mt-1.5 text-sm font-medium sm:text-[15px]">
                  {title}
                </p>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-6">
              <span className="text-foreground/80 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                {availability}
              </span>
            </div>

            {/* Headline and intro */}
            <h2 className="mt-5 max-w-xl text-2xl leading-snug font-bold tracking-tight sm:text-[2.1rem] sm:leading-[1.15]">
              {headline}
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl text-[15px] leading-relaxed sm:text-lg sm:leading-relaxed">
              {intro}
            </p>
            {introFr && (
              <p
                lang="fr"
                className="text-muted-foreground/80 mt-2 max-w-xl text-sm leading-relaxed"
              >
                {introFr}
              </p>
            )}

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                track={{
                  name: 'button_click',
                  data: { buttonId: 'hero_contact', section: 'hero' },
                }}
              >
                <Link href="/contact">
                  Get in touch
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                track={{
                  name: 'button_click',
                  data: { buttonId: 'hero_resume', section: 'hero' },
                }}
              >
                <Link href="/resume">
                  <CV className="size-4" />
                  Resume
                </Link>
              </Button>

              {/* Social links */}
              <div className="ml-1 flex items-center gap-1">
                {socialLinks
                  .filter((link) => link.name !== 'Email')
                  .map((link) => {
                    const isExternal = link.href.startsWith('http');
                    return (
                      <TrackedLink
                        key={link.name}
                        href={link.href}
                        aria-label={link.name}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="text-muted-foreground hover:bg-accent hover:text-foreground border-border flex size-9 items-center justify-center rounded-lg border transition-colors"
                        track={{
                          name: 'external_link_click',
                          data: {
                            url: link.href,
                            text: link.name,
                            location: 'hero',
                          },
                        }}
                      >
                        <span className="block size-[18px]">{link.icon}</span>
                      </TrackedLink>
                    );
                  })}
              </div>
            </div>

            {/* Location and "now" */}
            <div className="text-muted-foreground mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden className="size-3.5" />
                {location}
              </span>
              {now && (
                <span>
                  <span className="text-foreground/70 font-medium">Now:</span>{' '}
                  {now}
                </span>
              )}
            </div>

            {/* Focus areas */}
            {focusAreas && focusAreas.length > 0 && (
              <ul className="border-border mt-8 max-w-lg space-y-2.5 border-t pt-5">
                {focusAreas.map((area) => (
                  <li
                    key={area.label}
                    className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3"
                  >
                    <span className="text-muted-foreground w-30 shrink-0 text-[11px] font-semibold tracking-[0.14em] uppercase">
                      {area.label}
                    </span>
                    <span className="flex flex-wrap gap-1.5">
                      {area.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="tag-inner-shadow bg-background border-border text-foreground/85 rounded-md border px-2 py-0.5 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 3D visual */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <HeroVisual className="mx-auto size-64 sm:size-80 md:size-[18rem] lg:size-[24rem]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
