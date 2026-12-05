'use client';
import Brand from './Brand';

import { ArrowUpRight, ArrowRight, Menu, X, Sparkles, Building2, UsersRound, BookOpen, MapPin, Phone } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { clinic } from '@/lib/config';
import BookingLink from './BookingLink';
import Link from './PageTransitions';

const links = [
  ['Treatments', '/treatments'], ['Our Clinic', '/about'], ['Specialists', '/specialists'],
  ['Journal', '/journal'], ['Contact', '/contact'],
];
const menuIcons = [Sparkles, Building2, UsersRound, BookOpen, MapPin];
const menuNotes = ['Skin, hair & aesthetic care', 'Get to know Revive', 'Meet your practitioners', 'Guides for your next step', 'Location, hours & enquiries'];
const subscribeScroll = (notify: () => void) => {
  window.addEventListener('scroll', notify, { passive: true });
  return () => window.removeEventListener('scroll', notify);
};

export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState<{ path: string; closing: boolean } | null>(null);
  const open = menu !== null && menu.path === path;
  const closing = open && menu.closing;
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 40, () => false);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setMenu(null);
    else setMenu(current => current && { ...current, closing: true });
  }

  useEffect(() => {
    if (!closing) return;
    const fallback = setTimeout(() => setMenu(null), 260);
    return () => clearTimeout(fallback);
  }, [closing]);

  useLayoutEffect(() => {
    if (!open) return;
    const opener = trigger.current;
    document.documentElement.dataset.menuOpen = 'true';
    closeButton.current?.focus({ preventScroll: true });
    const desktop = matchMedia('(min-width:1101px)');
    const close = () => setMenu(null);
    const resize = () => { if (desktop.matches) close(); };
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
      if (event.key !== 'Tab') return;
      const items = drawer.current?.querySelectorAll<HTMLElement>('a,button');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    desktop.addEventListener('change', resize);
    window.addEventListener('keydown', key);
    window.addEventListener('pageshow', close);
    window.addEventListener('popstate', close);
    return () => {
      delete document.documentElement.dataset.menuOpen;
      desktop.removeEventListener('change', resize);
      window.removeEventListener('keydown', key);
      window.removeEventListener('pageshow', close);
      window.removeEventListener('popstate', close);
      if (!desktop.matches && window.location.pathname === path) opener?.focus({ preventScroll: true });
    };
  }, [open, path]);

  return <>
    <header className={scrolled ? 'header solid' : 'header'} inert={open}>
      <Link href="/" className="brand"><Brand/></Link>
      <nav className="nav" aria-label="Main navigation">
        {links.map(([label, url]) => <Link key={url} href={url} aria-current={path === url ? 'page' : undefined}>{label}</Link>)}
        <BookingLink className="nav-book">Call to book<ArrowUpRight size={18} aria-hidden="true"/></BookingLink>
      </nav>
      <button ref={trigger} type="button" className="menu-toggle" aria-controls={open ? 'mobile-navigation' : undefined}
        aria-label="Open navigation" aria-expanded={open} onClick={() => setMenu({ path, closing: false })}>
        <Menu size={23} strokeWidth={1.6} aria-hidden="true"/>
      </button>
    </header>
    {open && createPortal(
      <div ref={drawer} className="mobile-drawer" data-closing={closing} data-lenis-prevent
        role="dialog" aria-modal="true" aria-label="Navigation"
        onAnimationEnd={event => { if (closing && event.target === event.currentTarget) setMenu(null); }}>
        <div className="drawer-header">
          <Link className="brand" href="/" onClick={closeMenu}><Brand/></Link>
          <button ref={closeButton} type="button" aria-label="Close navigation" className="drawer-close" onClick={closeMenu}>
            <X size={23} strokeWidth={1.6} aria-hidden="true"/>
          </button>
        </div>
        <div className="drawer-content">
          <div className="menu-intro"><span className="drawer-eyebrow">MAKE YOURSELF AT HOME</span><h2>How can we help?</h2></div>
          <nav id="mobile-navigation" aria-label="Mobile navigation">
            {links.map(([label, url], index) => { const Icon = menuIcons[index]; return <Link key={url} href={url} style={{ '--item': index } as React.CSSProperties}
              aria-current={path === url ? 'page' : undefined} onClick={closeMenu}>
              <span className="menu-link-icon"><Icon size={21} aria-hidden="true"/></span><span className="menu-link-copy"><strong>{label}</strong><small>{menuNotes[index]}</small></span><ArrowUpRight className="menu-link-arrow" size={18} aria-hidden="true"/>
            </Link>; })}
          </nav>
          <div className="menu-visit"><div><span className="eyebrow">LET’S TALK</span><p>Your next step starts here.</p></div><BookingLink className="drawer-book" onClick={closeMenu}><Phone size={17} aria-hidden="true"/><span>Call the clinic</span><ArrowRight size={18} aria-hidden="true"/></BookingLink><span className="menu-location"><MapPin size={14} aria-hidden="true"/>New Mirpur City, AJK · {clinic.landline.display}</span></div>
        </div>
      </div>, document.body)}
  </>;
}
