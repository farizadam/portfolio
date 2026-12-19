'use client';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useUmami } from '@/hooks/use-umami';
import { cn } from '@/lib/utils';
import type { AnalyticsEventData } from '@/types/analytics';
import { type Project } from '@/types/project';
import { ChevronDown } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

import ArrowRight from '../svgs/ArrowRight';
import Github from '../svgs/Github';
import PlayCircle from '../svgs/PlayCircle';
import Website from '../svgs/Website';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

interface ProjectCardProps {
  project: Project;
}

const STATUS_STYLES: Record<
  Project['status'],
  { label: string; className: string; dot: string }
> = {
  live: {
    label: 'Live',
    className:
      'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  'open-source': {
    label: 'Open source',
    className: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
  building: {
    label: 'Building',
    className:
      'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
};

export function ProjectCard({ project }: ProjectCardProps) {
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [canExpand, setCanExpand] = useState<boolean>(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const { trackEvent } = useUmami();

  // Stable, human-readable id derived from the project's details route
  const projectId =
    project.projectDetailsPageSlug?.split('/').filter(Boolean).pop() ??
    project.title;
  const descriptionId = `project-desc-${projectId
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;

  // Only offer the toggle when the clamped description actually overflows
  useEffect(() => {
    const el = descriptionRef.current;
    if (!el || expanded) return;

    const measure = () => {
      setCanExpand(el.scrollHeight > el.clientHeight + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, [expanded, project.description]);

  const isRealUrl = (url?: string) => Boolean(url && url !== '#');
  const isGithubUrl = (url?: string) => /github\.com/i.test(url ?? '');
  // A `link` that points at GitHub is treated as the repo, not a live site
  const githubHref = isRealUrl(project.github)
    ? project.github
    : isGithubUrl(project.link)
      ? project.link
      : undefined;
  const websiteHref =
    isRealUrl(project.link) && !isGithubUrl(project.link)
      ? project.link
      : undefined;
  const hasDetails = project.details && Boolean(project.projectDetailsPageSlug);
  const status = STATUS_STYLES[project.status] ?? STATUS_STYLES.building;

  const trackProject = (
    action: AnalyticsEventData['project_click']['action'],
  ) =>
    trackEvent({
      name: 'project_click',
      data: {
        projectId,
        projectTitle: project.title,
        action,
        location: 'project_card',
      },
    });

  return (
    <Card className="group border-border bg-card text-foreground hover:border-foreground/25 flex h-full w-full flex-col overflow-hidden rounded-xl border p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40">
      {/* Card Header: Media Banner */}
      <CardHeader className="relative p-0">
        <div className="bg-background relative aspect-video w-full overflow-hidden dark:bg-black">
          <Image
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            src={project.image}
            alt={`${project.title} preview`}
            width={1200}
            height={675}
            sizes="(min-width: 640px) 50vw, 100vw"
          />

          {/* Video Play Overlay */}
          {project.video && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label={`Play ${project.title} demo video`}
                  className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/15 opacity-100 backdrop-blur-[2px] transition-opacity duration-300 hover:bg-black/30 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
                  onClick={() => trackProject('play_video')}
                >
                  <span className="flex size-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-transform duration-200 hover:scale-110 hover:bg-white/30">
                    <PlayCircle className="size-8 fill-white/80" />
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="w-full max-w-4xl overflow-hidden border-neutral-800 bg-neutral-950 p-0">
                <div className="aspect-video w-full">
                  <video
                    className="h-full w-full object-cover"
                    src={project.video}
                    autoPlay
                    loop
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
                <DialogTitle className="sr-only">{project.title}</DialogTitle>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>

      {/* Card Body */}
      <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-1 flex-col">
          {/* Header Row: Category & Action Icons */}
          <div className="flex items-center justify-between gap-3">
            {project.category ? (
              <p className="text-[11px] font-semibold tracking-[0.18em] text-amber-600 uppercase dark:text-amber-400">
                {project.category}
              </p>
            ) : (
              <span />
            )}

            <div className="-mr-1.5 flex items-center gap-0.5">
              {websiteHref && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      className="text-muted-foreground hover:bg-accent hover:text-foreground flex size-9 items-center justify-center rounded-lg transition-colors"
                      href={websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      onClick={() => trackProject('visit_website')}
                    >
                      <Website className="size-[18px]" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>View Website</TooltipContent>
                </Tooltip>
              )}

              {githubHref && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      className="text-muted-foreground hover:bg-accent hover:text-foreground flex size-9 items-center justify-center rounded-lg transition-colors"
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code on GitHub`}
                      onClick={() => trackProject('visit_github')}
                    >
                      <Github className="size-[18px]" />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>View GitHub</TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>

          {/* Title */}
          <div className="mt-1.5">
            {hasDetails ? (
              <Link
                href={project.projectDetailsPageSlug}
                onClick={() => trackProject('view_details')}
                className="group/title inline-block"
              >
                <h3 className="group-hover/title:text-muted-foreground text-xl font-bold tracking-tight transition-colors">
                  {project.title}
                </h3>
              </Link>
            ) : (
              <h3 className="text-xl font-bold tracking-tight">
                {project.title}
              </h3>
            )}
          </div>

          {/* Highlight (lead line) */}
          {project.highlight && (
            <p className="text-foreground/90 mt-2.5 text-sm leading-relaxed font-medium">
              {project.highlight}
            </p>
          )}

          {/* Description */}
          <p
            ref={descriptionRef}
            id={descriptionId}
            className={cn(
              'text-muted-foreground mt-2 text-sm leading-relaxed',
              !expanded && 'line-clamp-2',
            )}
          >
            {project.description}
          </p>

          {canExpand && (
            <button
              type="button"
              onClick={() => setExpanded((open) => !open)}
              aria-expanded={expanded}
              aria-controls={descriptionId}
              className="focus-visible:ring-ring mt-2 inline-flex w-fit items-center gap-1 rounded-md text-xs font-semibold text-amber-600 transition-colors hover:text-amber-700 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none dark:text-amber-400 dark:hover:text-amber-300"
            >
              {expanded ? 'Show less' : 'Read more'}
              <ChevronDown
                aria-hidden
                className={cn(
                  'size-3.5 transition-transform duration-200',
                  expanded && 'rotate-180',
                )}
              />
            </button>
          )}

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-1">
              {project.technologies.map((technology, index) => (
                <Tooltip key={index}>
                  <TooltipTrigger asChild>
                    <div
                      aria-label={technology.name}
                      className="text-muted-foreground hover:bg-accent hover:text-foreground flex size-8 items-center justify-center rounded-md transition-colors"
                    >
                      <span className="block size-[18px]">
                        {technology.icon}
                      </span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{technology.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          )}
        </div>
      </CardContent>

      {/* Card Footer */}
      <CardFooter className="border-border flex items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-6">
        {/* Status Indicator */}
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.className}`}
        >
          <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden />
          {status.label}
        </span>

        {/* Primary action */}
        {hasDetails ? (
          <Link
            href={project.projectDetailsPageSlug}
            className="group/btn text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-200"
            onClick={() => trackProject('view_details')}
          >
            <span>Case study</span>
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </Link>
        ) : githubHref ? (
          <Link
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-200"
            onClick={() => trackProject('visit_github')}
          >
            <span>View code</span>
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </Link>
        ) : websiteHref ? (
          <Link
            href={websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-200"
            onClick={() => trackProject('visit_website')}
          >
            <span>Visit site</span>
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </Link>
        ) : (
          <span className="text-muted-foreground text-xs font-medium">
            Private codebase
          </span>
        )}
      </CardFooter>
    </Card>
  );
}
