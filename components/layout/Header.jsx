'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, Search, X, Phone } from 'lucide-react';
import { mainNav, utilityNav } from '@/content/navigation';
import ThemeToggle from './ThemeToggle';
import { openSearch } from './CommandPalette';

export default function Header({ notices = [] }) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  // close the mobile menu on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobile(false);
  }

  // hide on scroll down, show on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 240 && y > lastY.current && !mobile);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobile]);

  // Escape closes the mobile menu
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMobile(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Lock page scroll while the menu is open; move focus into it, and back to the button on close.
  const menuBtn = useRef(null);
  const closeBtn = useRef(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : '';
    if (mobile) closeBtn.current?.focus();
    else if (wasOpen.current) menuBtn.current?.focus();
    wasOpen.current = mobile;
  }, [mobile]);

  const isActive = (href) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
    <header
      className={`no-print sticky top-0 z-50 transition-transform duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      {/* Utility bar with notice ticker */}
      <div className="bg-ink-950 text-[13px] text-ink-100">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center gap-4 px-4 lg:px-8">
          <Link href="/notices" className="ribbon shrink-0 !text-[10px] hover:bg-ribbon-700">
            Notices
          </Link>
          <div className="relative min-w-0 flex-1 overflow-hidden" aria-label="Latest notices">
            {notices.length > 0 ? (
              <div className="marquee flex w-max gap-10 whitespace-nowrap">
                {[...notices, ...notices].map((n, i) => (
                  <a
                    key={i}
                    href={n.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-300"
                    tabIndex={i >= notices.length ? -1 : 0}
                    aria-hidden={i >= notices.length ? 'true' : undefined}
                  >
                    <span className="font-mono text-gold-500">{n.date}</span> · {n.title}
                  </a>
                ))}
              </div>
            ) : (
              <span>Admissions 2026-27 open · EAPCET / POLYCET / ECET code AMRN · PGECET code AMRN1</span>
            )}
          </div>
          <nav aria-label="Quick links" className="hidden items-center gap-4 lg:flex">
            {utilityNav.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-gold-300">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85 ${scrolled ? 'shadow-[0_6px_24px_-12px_rgba(10,26,63,.35)]' : ''}`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-3 px-4 lg:h-[76px] lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="A.M. Reddy Memorial College of Engineering & Technology, home">
            <Image src="/legacy/assets/img/logo.png" alt="" width={52} height={52} className="h-11 w-11 shrink-0 lg:h-[52px] lg:w-[52px]" priority />
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-[15px] font-bold tracking-tight text-fg sm:text-base lg:text-[17px]">
                A.M. Reddy Memorial
              </span>
              <span className="block truncate text-[11px] text-muted sm:text-xs">College of Engineering &amp; Technology · Narasaraopet</span>
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto hidden xl:block">
            <ul className="flex items-center">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`block whitespace-nowrap rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:text-accent ${isActive(item.href) ? 'text-accent' : 'text-fg'}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 xl:ml-3">
            <button
              type="button"
              onClick={openSearch}
              className="flex h-10 items-center gap-2 rounded-md border border-line px-2.5 text-sm text-muted hover:border-ink-700 hover:text-fg"
              aria-label="Search the website and documents"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden font-mono text-[11px] 2xl:inline">Ctrl K</span>
            </button>
            <ThemeToggle />
            <Link
              href="/enquire"
              className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-md bg-ribbon-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-ribbon-700 sm:flex"
            >
              Enquire now
            </Link>
            <button
              ref={menuBtn}
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line xl:hidden"
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              onClick={() => setMobile(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>

      </div>
    </header>

    {/* Mobile menu. Kept OUTSIDE <header>: the header always has a CSS transform (hide-on-scroll),
        and a transformed parent turns `position: fixed` into "fixed to the header", which
        squeezed this full-screen menu into the header's 105px strip. */}
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!mobile}
      className="no-print fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-surface xl:hidden"
    >
      <div className="sticky top-0 flex h-[68px] items-center justify-between border-b border-line bg-surface px-4">
        <span className="title-block text-muted">Menu</span>
        <button ref={closeBtn} type="button" onClick={() => setMobile(false)} className="flex h-10 w-10 items-center justify-center rounded-md border border-line">
          <X className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>
      <nav aria-label="Mobile" className="px-4 pb-32 pt-2">
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobile(false)}
            aria-current={isActive(item.href) ? 'page' : undefined}
            className={`block border-b border-line py-4 font-display text-lg font-semibold ${isActive(item.href) ? 'text-accent' : ''}`}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/enquire"
          onClick={() => setMobile(false)}
          className="mt-6 flex h-12 items-center justify-center rounded-md bg-ribbon-600 font-semibold text-white hover:bg-ribbon-700 sm:hidden"
        >
          Enquire now
        </Link>
        <div className="mt-6 grid grid-cols-2 gap-2">
          {utilityNav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMobile(false)} className="rounded-md border border-line px-3 py-3 text-sm">
              {l.label}
            </Link>
          ))}
        </div>
        <a href="tel:+919550254554" className="mt-6 flex items-center gap-2 text-sm text-muted">
          <Phone className="h-4 w-4" aria-hidden="true" /> Admissions: +91 95502 54554
        </a>
      </nav>
    </div>
    </>
  );
}
