import React, { useState } from 'react';
import { FaLinkedin, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { CgMail } from 'react-icons/cg';
import { HiPaperAirplane } from 'react-icons/hi';
import { IoLogoGithub } from 'react-icons/io5';
import { MdCheckCircle } from 'react-icons/md';
import { profile } from '../../data/profile';
import { Reveal, SectionHeading } from '../../components/ui';

const CONTACT_INFO = [
  { Icon: CgMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { Icon: FaPhoneAlt, label: 'Phone', value: profile.phoneDisplay, href: profile.phoneHref },
  { Icon: FaMapMarkerAlt, label: 'Location', value: profile.location, href: null },
];

const SOCIALS = [
  { Icon: IoLogoGithub, label: 'GitHub', href: profile.github },
  { Icon: FaLinkedin, label: 'LinkedIn', href: profile.linkedin },
  { Icon: CgMail, label: 'Email', href: `mailto:${profile.email}` },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.message.trim()) next.message = 'Message is required';
    return next;
  };

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setErrors((current) => ({ ...current, [event.target.name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }
    // Open the visitor's mail app with the message pre-filled,
    // addressed to Prince. They press Send in their mail app.
    const subject = form.subject.trim() || `Message from ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');
    window.location.href =
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const fields = [
    { name: 'name', label: 'Your name', type: 'text', placeholder: 'Full name' },
    { name: 'email', label: 'Your email', type: 'email', placeholder: 'your@email.com' },
    { name: 'subject', label: 'Subject (optional)', type: 'text', placeholder: 'Project enquiry' },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's work together"
        lead="Have a project in mind? Send a message and let's build something great."
      />

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <h2 className="text-xl font-bold">Contact information</h2>
          <div className="mt-6 space-y-4">
            {CONTACT_INFO.map(({ Icon, label, value, href }) => (
              <div key={label} className="card card-hover flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-lg text-accent">
                  <Icon />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="mt-0.5 block text-sm font-semibold transition hover:text-accent">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Find me on</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {SOCIALS.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-accent"
              >
                <Icon className="text-base" /> {label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="card p-6 sm:p-8">
          <h2 className="text-xl font-bold">Send a message</h2>
          <p className="mt-2 text-sm text-muted">
            This opens your mail app with the message ready to send to {profile.email}.
          </p>

          {sent && (
            <p className="mt-5 flex items-center gap-2 rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold text-accent">
              <MdCheckCircle className="text-lg" /> Your mail app should now be open — press Send there to finish.
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="mb-2 block text-sm font-semibold">
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="field"
                />
                {errors[field.name] && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">{errors[field.name]}</p>
                )}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project…"
                className="field resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium text-red-500">{errors.message}</p>
              )}
            </div>
            <button type="submit" className="btn btn-primary w-full sm:w-auto">
              Send Message <HiPaperAirplane />
            </button>
          </form>
        </Reveal>
      </div>
    </main>
  );
}
