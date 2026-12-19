import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import ArrowRight from '@/components/svgs/ArrowRight';
import { Button } from '@/components/ui/button';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { getAllTags, getPublishedBlogPosts } from '@/lib/blog';
import { Link } from 'next-view-transitions';
import { Suspense } from 'react';

import { BlogPageClient } from './BlogPageClient';

export const metadata = getMetadata('/blog');

export default function BlogPage() {
  const posts = getPublishedBlogPosts();
  const tags = getAllTags();

  return (
    <Container className="py-10 sm:py-14">
      <PageHeader
        eyebrow="Writing"
        title="Articles"
        description="Notes on building full stack products: architecture decisions, performance work, and lessons from shipping."
      />

      {posts.length > 0 ? (
        <Suspense fallback={null}>
          <BlogPageClient initialPosts={posts} initialTags={tags} />
        </Suspense>
      ) : (
        <div className="border-border mt-10 rounded-2xl border border-dashed px-6 py-14 text-center">
          <p className="text-muted-foreground text-xs font-semibold tracking-[0.3em] uppercase">
            Coming soon
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">
            The first articles are in progress.
          </h2>
          <p className="text-muted-foreground mx-auto mt-3 max-w-md text-sm leading-relaxed">
            Until then, the projects page shows what I have been building and
            the stack behind it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/projects">
                Browse projects
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>
      )}
    </Container>
  );
}
