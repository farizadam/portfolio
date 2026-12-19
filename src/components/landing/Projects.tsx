'use client';

import { projects } from '@/config/Projects';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { ProjectList } from '../projects/ProjectList';
import ArrowRight from '../svgs/ArrowRight';
import { Button } from '../ui/button';

export default function Projects() {
  return (
    <Container id="projects" className="py-12 sm:py-16">
      <SectionHeading subHeading="Featured" heading="Projects" />

      <ProjectList className="mt-8" projects={projects.slice(0, 4)} />

      <div className="mt-8 flex justify-center">
        <Button
          variant="outline"
          asChild
          track={{
            name: 'button_click',
            data: { buttonId: 'show_all_projects', section: 'projects' },
          }}
        >
          <Link href="/projects">
            Show all {projects.length} projects
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </Container>
  );
}
