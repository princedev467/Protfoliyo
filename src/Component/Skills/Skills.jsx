import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaDatabase, FaLaptopCode, FaServer, FaTools } from 'react-icons/fa';
import { skillGroups } from '../../data/profile';
import { Chip, Reveal, SectionHeading } from '../../components/ui';

const GROUP_ICONS = {
  Frontend: FaLaptopCode,
  Backend: FaServer,
  Databases: FaDatabase,
  'Tools & Deployment': FaTools,
};

const GROUP_NOTES = {
  Frontend: 'Interfaces that are fast, responsive and easy to use.',
  Backend: 'APIs, authentication and real-time features.',
  Databases: 'Data modelling, queries and caching.',
  'Tools & Deployment': 'Version control, testing and shipping to production.',
};

export default function Skills() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        eyebrow="Skills"
        title="My tech stack"
        lead="Grouped by where each tool sits in a full-stack application — the stack I actually build with."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = GROUP_ICONS[group.title] || FaTools;
          return (
            <Reveal key={group.title} delay={index * 100} className="card card-hover p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-xl text-accent">
                  <Icon />
                </span>
                <div>
                  <h2 className="text-lg font-bold">{group.title}</h2>
                  <p className="text-sm text-muted">{GROUP_NOTES[group.title]}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => <Chip key={skill}>{skill}</Chip>)}
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="card mt-12 p-8 text-center sm:p-10">
        <h2 className="section-title">Want this stack on your project?</h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-muted">
          From a business website to a complete e-commerce platform, I can build it end to end.
        </p>
        <Link to="/contact" className="btn btn-primary mt-7">
          Let&apos;s Talk <FaArrowRight className="text-xs" />
        </Link>
      </Reveal>
    </main>
  );
}
