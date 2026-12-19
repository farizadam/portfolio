import { skillGroups } from '@/config/Skills';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="border-border bg-card/40 border-y">
      <Container className="py-12 sm:py-16">
        <SectionHeading subHeading="Stack" heading="What I work with" />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="border-border bg-background/60 hover:border-foreground/25 rounded-xl border p-5 transition-colors duration-300"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-base font-bold">{group.label}</h3>
                <p className="text-muted-foreground text-xs">
                  {group.description}
                </p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="tag-inner-shadow border-border bg-background text-foreground/85 hover:text-foreground inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors"
                  >
                    <span className="block size-4">{item.icon}</span>
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
