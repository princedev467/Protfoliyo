import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBriefcase, FaGraduationCap, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import { CgMail } from 'react-icons/cg';
import { IoLogoGithub } from 'react-icons/io5';
import { profile, qualification, work } from '../../data/profile';
import { Reveal, SectionHeading } from '../../components/ui';

const TIMELINE = [
  {
    Icon: FaBriefcase,
    period: work.period,
    title: `${work.role} — ${work.company}`,
    detail: `${work.location}. ${work.detail}`,
  },
  {
    Icon: FaGraduationCap,
    period: qualification.period,
    title: qualification.degree,
    detail: `${qualification.institution}. ${qualification.detail}`,
  },
];

export default function About() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading eyebrow="About" title={`About ${profile.name}`} lead={profile.headline} />

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <img
            src={profile.photo}
            alt={profile.name}
            className="photo-frame aspect-[4/5] w-full max-w-md object-cover"
            loading="lazy"
          />
          <div className="card mt-6 max-w-md space-y-3 p-6 text-sm">
            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="shrink-0 text-accent" /> {profile.location}
            </p>
            <p className="flex items-center gap-3">
              <CgMail className="shrink-0 text-lg text-accent" />
              <a href={`mailto:${profile.email}`} className="font-medium transition hover:text-accent">
                {profile.email}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <IoLogoGithub className="shrink-0 text-lg text-accent" />
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-medium transition hover:text-accent">
                github.com/princedev467
              </a>
            </p>
            <p className="flex items-center gap-3">
              <FaLinkedin className="shrink-0 text-accent" />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium transition hover:text-accent">
                LinkedIn profile
              </a>
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="text-2xl font-bold">Full-stack developer from Surat</h2>
            <p className="mt-4 leading-relaxed text-muted">{profile.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">
              I care about clean structure as much as the final screen: reusable components,
              dynamic data instead of hardcoding, and APIs that are designed before they are built.
              That approach runs through my e-commerce, learning-platform and productivity projects.
            </p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {TIMELINE.map(({ Icon, period, title, detail }, index) => (
              <Reveal key={title} delay={index * 120} className="card card-hover flex gap-5 p-6 sm:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-xl text-accent">
                  <Icon />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{period}</p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap gap-3">
            <Link to="/skills" className="btn btn-primary">
              See My Skills <FaArrowRight className="text-xs" />
            </Link>
            <Link to="/contact" className="btn btn-ghost">Contact Me</Link>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
