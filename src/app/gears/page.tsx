import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import { TrackedLink } from '@/components/common/TrackedLink';
import { devices, software, webExtensions } from '@/config/Gears';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { ArrowUpRight } from 'lucide-react';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = getMetadata('/gears');

const linkGroups = [
  {
    title: 'Web Extensions',
    items: webExtensions,
    location: 'gears_extensions',
  },
  { title: 'Software', items: software, location: 'gears_software' },
];

export default function GearsPage() {
  return (
    <Container className="py-10 sm:py-14">
      <PageHeader
        eyebrow="Toolbox"
        title="Gears"
        description="The hardware, browser extensions, and software I use day to day to get work done."
      />

      <div className="mt-10 space-y-12">
        {/* Devices Section */}
        <section>
          <h2 className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
            Devices
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {devices.map((device) => (
              <li
                key={device.name}
                className="border-border bg-card/60 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm"
              >
                <span className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-lg">
                  {device.icon}
                </span>
                <span className="text-foreground/85">{device.name}</span>
              </li>
            ))}
          </ul>
        </section>

        {linkGroups.map((group) => (
          <section key={group.title}>
            <h2 className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
              {group.title}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item.name}>
                  <TrackedLink
                    target="_blank"
                    rel="noopener noreferrer"
                    href={item.href}
                    className="tag-inner-shadow border-border bg-background text-foreground/85 hover:border-foreground/25 hover:text-foreground inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm transition-colors"
                    track={{
                      name: 'external_link_click',
                      data: {
                        url: item.href,
                        text: item.name,
                        location: group.location,
                      },
                    }}
                  >
                    {item.name}
                    <ArrowUpRight className="text-muted-foreground size-3.5" />
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
