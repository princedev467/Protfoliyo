import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin } from 'react-icons/fa';
import { IoLogoGithub } from 'react-icons/io5';
import { profile } from '../data/profile';

const SOCIALS = [
  { label: 'GitHub', href: profile.github, Icon: IoLogoGithub },
  { label: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedin },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="text-sm font-bold">{profile.name}</p>
          <p className="mt-1 text-xs text-muted">
            {profile.shortHeadline} · {profile.location}
          </p>
        </div>

        <nav aria-label="Footer" className="flex items-center gap-6 text-sm font-medium text-muted">
          <Link to="/about" className="transition hover:text-accent">About</Link>
          <Link to="/skills" className="transition hover:text-accent">Skills</Link>
          <Link to="/contact" className="transition hover:text-accent">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-muted transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-accent"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-muted">
        © {year} {profile.name}. All rights reserved.
      </div>
    </footer>
  );
}
