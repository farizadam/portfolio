'use client';

import { heroConfig } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import Image from 'next/image';

import Container from '../common/Container';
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
                    className="bg-background ring-background size-[72px] rounded-full object-cover ring-2 sm:size-24"
                    priority
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-center">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {name}
                </h1>
                <p className="text-muted-foreground mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-[15px]">
                  <span className="text-foreground/85 font-medium">
                    {title}
                  </span>
                  <span aria-hidden className="text-border">
                    /
                  </span>
                  <span>{location}</span>
                </p>
              </div>
            </div>

            {/* Headline and intro */}
            <h2 className="mt-8 max-w-xl text-2xl leading-snug font-bold tracking-tight sm:text-[2.1rem] sm:leading-[1.15]">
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
            </div>

            {/* Status and "now" */}
            <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="text-foreground/80 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {availability}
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
              <ul className="border-border sm:divide-border mt-8 grid max-w-lg gap-3 border-t pt-5 text-sm sm:grid-cols-3 sm:gap-0 sm:divide-x">
                {focusAreas.map((area) => (
                  <li
                    key={area.label}
                    className="flex flex-wrap items-baseline gap-x-2 sm:block sm:px-4 sm:first:pl-0 sm:last:pr-0"
                  >
                    <p className="text-foreground/90 font-semibold">
                      {area.label}
                    </p>
                    <p className="text-muted-foreground text-xs leading-relaxed sm:mt-1">
                      {area.detail}
                    </p>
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
