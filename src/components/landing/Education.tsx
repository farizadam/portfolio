import { educationConfig } from '@/config/Education';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function Education() {
  return (
    <section id="education" className="border-border bg-card/40 border-y">
      <Container className="py-12 sm:py-16">
        <SectionHeading subHeading="Academics" heading="Education" />

        <div className="divide-border mt-8 divide-y">
          {educationConfig.map((edu) => (
            <article
              key={edu.institution}
              className="py-6 first:pt-0 last:pb-0"
            >
              <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:gap-x-10">
                <div className="flex items-start gap-4">
                  {edu.logo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={edu.logo}
                      alt={`${edu.institution} logo`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="ring-border size-12 shrink-0 rounded-lg bg-white object-contain p-1 ring-1"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="bg-muted text-muted-foreground ring-border flex size-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold ring-1"
                    >
                      {edu.institution.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-bold">{edu.institution}</h3>
                    <p className="text-muted-foreground mt-0.5 text-sm">
                      {edu.degree}
                    </p>
                  </div>
                </div>
                <div className="text-muted-foreground text-sm sm:text-right">
                  <p className="whitespace-nowrap">{edu.date}</p>
                </div>
              </div>

              {edu.coursework.length > 0 && (
                <div className="mt-4 sm:pl-16">
                  <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
                    Relevant Coursework
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="tag-inner-shadow border-border bg-background text-muted-foreground rounded-md border px-2.5 py-1 text-xs"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
