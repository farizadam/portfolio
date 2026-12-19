'use client';

import { githubConfig } from '@/config/Github';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import GithubIcon from '../svgs/Github';
import { Button } from '../ui/button';

export default function Github() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || resolvedTheme === 'dark';

  const graphUrl = isDark
    ? `https://ghchart.rshah.org/39d353/${githubConfig.username}`
    : `https://ghchart.rshah.org/40c463/${githubConfig.username}`;

  return (
    <Container id="github" className="py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionHeading
              subHeading="Open Source"
              heading="GitHub Activity"
            />
            <p className="text-muted-foreground mt-2 text-sm">
              <b className="text-foreground/80">{githubConfig.username}</b>
              &apos;s {githubConfig.subtitle}
            </p>
          </div>
          <Button
            variant="outline"
            asChild
            track={{
              name: 'external_link_click',
              data: {
                url: `https://github.com/${githubConfig.username}`,
                text: 'View Profile',
                location: 'github_section',
              },
            }}
          >
            <Link
              href={`https://github.com/${githubConfig.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <GithubIcon className="h-4 w-4" />
              View Profile
            </Link>
          </Button>
        </div>

        {/* Content */}
        <div className="border-border bg-card/50 relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-xl border p-4 sm:p-6">
          {mounted ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              alt="GitHub Activity Graph"
              src={graphUrl}
              width="100%"
              loading="lazy"
              className="h-auto max-w-full rounded-md"
            />
          ) : (
            <div className="bg-muted h-[200px] w-full animate-pulse rounded-md" />
          )}
        </div>
      </div>
    </Container>
  );
}
