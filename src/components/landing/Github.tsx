'use client';

import { githubConfig } from '@/config/Github';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import Container from '../common/Container';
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
    <Container id="github" className="py-10 sm:py-14">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-foreground text-2xl font-bold">
              {githubConfig.title}
            </h2>
            <p className="text-muted-foreground text-sm">
              <b>{githubConfig.username}</b>&apos;s {githubConfig.subtitle}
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
              className="inline-flex items-center gap-2"
            >
              <GithubIcon className="h-4 w-4" />
              View Profile
            </Link>
          </Button>
        </div>

        {/* Content */}
        <div className="relative overflow-hidden">
          <div className="border-border bg-card/50 relative flex min-h-[200px] items-center justify-center rounded-xl border p-6">
            {mounted ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                alt="GitHub Activity Graph"
                src={graphUrl}
                width="100%"
                className="h-auto max-w-full rounded-md"
              />
            ) : (
              <div className="bg-muted h-[200px] w-full animate-pulse rounded-md"></div>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
