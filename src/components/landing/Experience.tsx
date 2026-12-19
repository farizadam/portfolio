import { experiences } from '@/config/Experience';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

export default function Experience() {
  return (
    <Container id="experience" className="py-12 sm:py-16">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading subHeading="Career" heading="Experience" />
        <Link
          href="/work-experience"
          className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200"
        >
          View all
        </Link>
      </div>

      <div className="divide-border mt-8 divide-y">
        {experiences.map((experience) => (
          <article
            key={experience.company}
            className="grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] sm:gap-x-10"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-lg font-bold">{experience.company}</h3>
                {experience.isCurrent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500" />{' '}
                    Current
                  </span>
                )}
                {experience.website && experience.website !== '#' && (
                  <a
                    href={experience.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground text-xs underline-offset-4 transition-colors hover:underline"
                  >
                    {experience.website
                      .replace(/^https?:\/\/(www\.)?/, '')
                      .replace(/\/$/, '')}
                  </a>
                )}
              </div>
              <p className="text-foreground/75 mt-0.5 text-sm font-medium">
                {experience.position}
              </p>
              {experience.description[0] && (
                <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed">
                  {experience.description[0]}
                </p>
              )}
              {experience.technologies.length > 0 && (
                <ul className="mt-3 flex flex-wrap items-center gap-2">
                  {experience.technologies.map((tech) => (
                    <li key={tech.name}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="text-muted-foreground hover:text-foreground block size-5 transition-all duration-200 hover:scale-110">
                            {tech.icon}
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>{tech.name}</TooltipContent>
                      </Tooltip>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="text-muted-foreground text-sm sm:text-right">
              <p className="whitespace-nowrap">
                {experience.startDate} –{' '}
                {experience.isCurrent ? 'Present' : experience.endDate}
              </p>
              <p>{experience.location}</p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
