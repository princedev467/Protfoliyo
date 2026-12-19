import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBriefcase, FaGraduationCap, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import { IoLogoGithub } from 'react-icons/io5';
import { profile, projects, qualification, skillGroups, work } from '../../data/profile';
import { Chip, Reveal, SectionHeading } from '../../components/ui';

function CredentialCard({ Icon, label, title, subtitle, period, detail, delay }) {
  return (
    <Reveal delay={delay} className="card card-hover p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-xl text-accent">
          <Icon />
        </span>
        <span className="rounded-full bg-[var(--surface-2)] px-3 py-1 text-xs font-semibold text-muted">
          {period}
        </span>
      </div>
      <p className="eyebrow mt-5">{label}</p>
      <h3 className="mt-2 text-lg font-bold leading-snug">{title}</h3>
      <p className="mt-1 text-sm font-semibold text-accent">{subtitle}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{detail}</p>
    </Reveal>
  );
}

export default function Home_3() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-band">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:py-24">
          <div>
            <p className="rise eyebrow">Hello, I&apos;m {profile.name}</p>
            <h1 className="rise rise-1 mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              I build complete
              <span className="block bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                web applications.
              </span>
            </h1>
            <p className="rise rise-2 mt-5 max-w-xl text-base font-medium leading-relaxed text-muted sm:text-lg">
              {profile.headline}
            </p>
            <p className="rise rise-2 mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {profile.intro}
            </p>
            <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
              <Link to="/contact" className="btn btn-primary">
                Let&apos;s Talk <FaArrowRight className="text-xs" />
              </Link>
              <a href="#projects" className="btn border border-white/25 text-white hover:border-teal-300 hover:text-teal-200">
                View Projects
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="rounded-full border border-white/25 p-3 text-lg transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-200">
                <IoLogoGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="rounded-full border border-white/25 p-3 text-lg transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-200">
                <FaLinkedin />
              </a>
            </div>
            <p className="rise rise-4 mt-7 flex items-center gap-2 text-sm text-muted">
              <FaMapMarkerAlt className="text-teal-300" /> {profile.location}
            </p>
          </div>

          <div className="rise rise-2 mx-auto w-full max-w-sm">
            <img
              src={profile.photo}
              alt={profile.name}
              className="photo-frame aspect-[4/5] w-full object-cover"
              loading="eager"
            />
            <div className="accent-line mx-auto mt-5 w-24" />
            <p className="mt-4 text-center text-sm font-semibold">
              {work.role} · {work.company}
            </p>
            <p className="mt-1 text-center text-xs text-muted">{qualification.degree}</p>
          </div>
        </div>
      </section>

      {/* Qualification & work */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Qualification & Work"
          title="Education and experience"
          lead="A computer-applications degree, and full-time work building production web applications in Surat."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <CredentialCard
            Icon={FaGraduationCap}
            label="Qualification"
            title={qualification.degree}
            subtitle={qualification.institution}
            period={qualification.period}
            detail={qualification.detail}
          />
          <CredentialCard
            Icon={FaBriefcase}
            label="Work"
            title={work.role}
            subtitle={`${work.company} · ${work.location}`}
            period={work.period}
            detail={work.detail}
            delay={120}
          />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects"
            lead="Real applications, built end to end — database, APIs and interface."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.name} delay={index * 120} className="card card-hover flex flex-col p-6 sm:p-7">
                <div className="accent-line w-12" />
                <h3 className="mt-5 text-lg font-bold leading-snug">{project.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => <Chip key={tech}>{tech}</Chip>)}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:gap-3"
                >
                  {project.linkLabel} <FaArrowRight className="text-xs" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Tech Stack"
          title="What I work with"
          lead="The tools I use to design, build and deploy full-stack applications."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 100} className="card card-hover p-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-accent">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => <Chip key={skill}>{skill}</Chip>)}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <h2 className="section-title">Have a project in mind?</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted">
            I&apos;m open to discussing web applications, e-commerce builds and full-stack development work.
          </p>
          <Link to="/contact" className="btn btn-primary mt-7">
            Get in Touch <FaArrowRight className="text-xs" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
