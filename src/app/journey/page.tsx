import { BlogComponents } from '@/components/blog/BlogComponents';
import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import ArrowRight from '@/components/svgs/ArrowRight';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { getJourneyContent } from '@/lib/journey';
import { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = getMetadata('/journey');

export default function JourneyPage() {
  const data = getJourneyContent();

  return (
    <Container className="py-10 sm:py-14">
      <PageHeader
        eyebrow="Story"
        title="Journey"
        description="A timeline of my learning, projects, and milestones."
      />

      <div className="prose prose-neutral dark:prose-invert mt-8 max-w-none">
        {data ? (
          <MDXRemote source={data.content} components={BlogComponents} />
        ) : (
          <p className="not-prose text-muted-foreground text-sm">
            Journey content is being written.
          </p>
        )}
      </div>

      <div className="border-border mt-10 border-t pt-6">
        <Link
          href="/journey/certificates"
          className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
        >
          Certificates &amp; achievements
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Container>
  );
}
