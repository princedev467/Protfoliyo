import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaRegMoon } from 'react-icons/fa';
import { LuSun } from 'react-icons/lu';
import { RiMenu5Line } from 'react-icons/ri';
import { RxCross2 } from 'react-icons/rx';
import { ThemeContext } from '../context/theme.context';
import { profile } from '../data/profile';

const MENU_ITEMS = [
  { link: '/', label: 'Home' },
  { link: '/about', label: 'About' },
  { link: '/skills', label: 'Skills' },
  { link: '/contact', label: 'Contact' },
];

function Wordmark() {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-sm font-bold tracking-wide text-white">
        PM
      </span>
      <span className="leading-tight">
        <span className="block text-base font-bold">{profile.name}</span>
        <span className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted">
          {profile.shortHeadline}
        </span>
      </span>
    </span>
  );
}

export default function Header() {
  const [menu, setMenu] = useState(false);
  const theme = useContext(ThemeContext);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);

  return (
    <>
    <header className="header-glass sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Home" onClick={() => setMenu(false)}>
          <Wordmark />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-semibold">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.link}
                  className={({ isActive }) =>
                    `relative pb-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-teal-500 after:transition-all after:duration-300 ${
                      isActive
                        ? 'text-accent after:w-full'
                        : 'text-muted after:w-0 hover:text-accent hover:after:w-full'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Toggle theme"
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 text-base text-muted transition hover:text-accent"
            onClick={() => theme.ToggleTheme(theme.theme)}
          >
            {theme.theme === 'light' ? <FaRegMoon /> : <LuSun />}
          </button>
          <Link to="/contact" className="btn btn-primary !px-5 !py-2.5 max-lg:!hidden">
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 text-lg text-muted transition hover:text-accent lg:hidden"
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <RxCross2 /> : <RiMenu5Line />}
          </button>
        </div>
      </div>
    </header>

      {/* Backdrop and drawer must live OUTSIDE <header>: .header-glass uses
          backdrop-filter, which makes the header the containing block for
          fixed descendants — inside it, the drawer was sized to the header
          height and its links overflowed transparently over the page. */}
      {menu && (
        <div className="menu-backdrop lg:hidden" onClick={() => setMenu(false)} aria-hidden="true" />
      )}

      {/* Mobile drawer — closed state stays invisible and non-interactive
          so it can never appear on sideways scroll (mobile navbar fix). */}
      <div
        aria-hidden={!menu}
        className={`drawer fixed right-0 top-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col p-6 shadow-2xl transition-[transform,visibility] duration-300 ease-in-out lg:hidden ${
          menu ? 'visible translate-x-0' : 'invisible translate-x-full pointer-events-none'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Wordmark />
          <button
            type="button"
            aria-label="Close menu"
            className="text-2xl text-muted transition hover:text-accent"
            onClick={() => setMenu(false)}
          >
            <RxCross2 />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="flex-1">
          <ul className="space-y-2">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.link}
                  onClick={() => setMenu(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-semibold transition ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-accent'
                        : 'text-muted hover:bg-[var(--surface-2)] hover:text-accent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/contact" onClick={() => setMenu(false)} className="btn btn-primary mt-6 w-full">
          Let&apos;s Talk
        </Link>
      </div>
    </>
  );
}
