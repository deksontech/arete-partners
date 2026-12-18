"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { socialLinks } from "@/content/socialLinks";
import styles from "./Header.module.css";

const topbarSocials = [
  { label: "Facebook", glyph: "f", href: socialLinks.facebook },
  { label: "LinkedIn", glyph: "in", href: socialLinks.linkedin },
  { label: "X", glyph: "X", href: socialLinks.twitter },
  { label: "YouTube", glyph: "\u25B6", href: socialLinks.youtube },
].filter((social) => social.href);

const navigation = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/pharmaceutical-sector" },
  { label: "Trainings", href: "/trainings" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/career" },
] as const;

type NavIconName =
  | "growth" | "gauge" | "flow" | "service" | "building"
  | "pill" | "factory" | "pulse" | "umbrella" | "plane" | "car" | "globe" | "cap" | "silo"
  | "about" | "board";

type MenuItem = { label: string; href: string; text: string; icon: NavIconName };
type MenuName = "About" | "Services" | "Industries";

const menus: Record<MenuName, { intro: string; allLabel?: string; allHref?: string; items: MenuItem[] }> = {
  About: {
    intro: "Who we are, how we work, and the senior advisors who guide our client work.",
    items: [
      { label: "About Us", href: "/about", text: "Our purpose, philosophy and execution system", icon: "about" },
      { label: "Advisory Board", href: "/advisory-board", text: "Senior practitioners who advise our teams", icon: "board" },
    ],
  },
  Services: {
    intro: "Five practices, one execution system. Each one turns strategy into results you can measure.",
    allLabel: "View all services",
    allHref: "/services",
    items: [
      { label: "Growth & Transformation", href: "/growth-transformation", text: "From scattered initiatives to a single growth spine", icon: "growth" },
      { label: "Operational Excellence", href: "/operational-excellence", text: "Disciplined, data-led operations", icon: "gauge" },
      { label: "Process Advisory", href: "/process-advisory", text: "A governed, scalable process backbone", icon: "flow" },
      { label: "Service Delivery", href: "/service-delivery", text: "Consistent, experience-led delivery", icon: "service" },
      { label: "Corporate Function Transformation", href: "/corporate-function", text: "An integrated corporate backbone", icon: "building" },
    ],
  },
  Industries: {
    intro: "Deep sector knowledge, applied through the same execution discipline.",
    items: [
      { label: "Pharmaceutical", href: "/pharmaceutical-sector", text: "Strategy, digital and operational excellence", icon: "pill" },
      { label: "Manufacturing", href: "/industrial-manufacturing-sector", text: "Compete on cost, quality and reliability", icon: "factory" },
      { label: "Healthcare", href: "/healthcare", text: "Quality, access and sustainable performance", icon: "pulse" },
      { label: "Insurance", href: "/insurance", text: "Growth, trust and operational resilience", icon: "umbrella" },
      { label: "Aerospace & Defence", href: "/aerospace-defence", text: "Strategy, execution and transformation", icon: "plane" },
      { label: "Automotive", href: "/automotive", text: "Operations and digital-led change", icon: "car" },
      { label: "Global Capability Centers", href: "/global-capability-centers", text: "GCCs as engines of enterprise value", icon: "globe" },
      { label: "Education", href: "/education", text: "Shaping the next generation of value creators", icon: "cap" },
      { label: "Cement", href: "/cement-industry", text: "Smarter, leaner and more sustainable plants", icon: "silo" },
    ],
  },
};

function NavIcon({ name }: { name: NavIconName }) {
  const shapes: Record<NavIconName, ReactNode> = {
    growth: <><path d="M3.5 17.5 9 12l3.5 3.5 8-8" /><path d="M15 7.5h5.5V13" /></>,
    gauge: <><path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0" /><path d="m12 13.5 4-4.5" /><circle cx="12" cy="14" r="1.4" /></>,
    flow: <><rect x="3" y="4" width="6" height="5" rx="1.2" /><rect x="15" y="15" width="6" height="5" rx="1.2" /><path d="M6 9v4.5a2 2 0 0 0 2 2h7" /><path d="m13 13.5 2 2-2 2" /></>,
    service: <><path d="M4 16h16" /><path d="M5.5 16a6.5 6.5 0 0 1 13 0" /><path d="M12 9.5V7.5" /><path d="M3 19.5h18" /></>,
    building: <><path d="M4.5 20.5V6.5l7.5-3 7.5 3v14" /><path d="M3 20.5h18" /><path d="M9 9.5h.01M15 9.5h.01M9 13.5h.01M15 13.5h.01" /><path d="M10.5 20.5v-3.5h3v3.5" /></>,
    pill: <><rect x="3.2" y="8.5" width="17.6" height="7" rx="3.5" transform="rotate(-45 12 12)" /><path d="m9.5 9.5 5 5" /></>,
    silo: <><path d="M4 20.5h16" /><path d="M6 20.5V8l3-3 3 3v12.5" /><path d="M12 20.5v-7l4-2 4 2v7" /><path d="M6 12h6M14 15.5h4" /></>,
    factory: <><path d="M3 20.5V11l5 3V11l5 3V5.5h4l1.5 15" /><path d="M3 20.5h18" /><path d="M7 17h2M12 17h2" /></>,
    pulse: <><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" /><path d="M7 12.5h2.5l1.3-2.3 2 4.3 1.3-2h2.9" /></>,
    umbrella: <><path d="M3 12a9 9 0 0 1 18 0Z" /><path d="M12 12v6a2 2 0 0 1-4 0" /><path d="M12 3v.5" /></>,
    plane: <><path d="M10.2 13.8 3.5 11l1.6-1.6 7.4 1.1 4.2-4.2a1.9 1.9 0 0 1 2.7 2.7l-4.2 4.2 1.1 7.4-1.6 1.6-2.8-6.7" /><path d="m7 17 1.5-1.5" /></>,
    car: <><path d="M4 16.5v-4l2-4.5a2 2 0 0 1 1.8-1.2h8.4A2 2 0 0 1 18 8l2 4.5v4" /><path d="M3.5 12.5h17v4h-17Z" /><circle cx="7.5" cy="18" r="1.6" /><circle cx="16.5" cy="18" r="1.6" /></>,
    globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17" /><path d="M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5Z" /></>,
    about: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5" /><path d="M12 7.8v.01" /></>,
    board: <><circle cx="8" cy="8.5" r="2.6" /><circle cx="16" cy="8.5" r="2.6" /><path d="M3.5 19c.4-3.2 2.2-5 4.5-5s4.1 1.8 4.5 5" /><path d="M11.5 19c.4-3.2 2.2-5 4.5-5s4.1 1.8 4.5 5" /></>,
    cap: <><path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5Z" /><path d="M6.5 11.5v4.5c1.5 1.3 3.4 2 5.5 2s4-.7 5.5-2v-4.5" /><path d="M21.5 9.5v5" /></>,
  };
  return <svg aria-hidden="true" className={styles.icon} fill="none" viewBox="0 0 24 24">{shapes[name]}</svg>;
}

type HeaderIconName = "phone" | "mail" | "pin" | "search" | "menu" | "close" | "chevron" | "arrow";

function HeaderIcon({ name }: { name: HeaderIconName }) {
  const paths: Record<HeaderIconName, ReactNode> = {
    phone: <path d="M7.2 3.5 9.6 7l-1.8 1.8a14.3 14.3 0 0 0 7.4 7.4l1.8-1.8 3.5 2.4-.8 3.1a2 2 0 0 1-2 1.5C9.3 20.7 3.3 14.7 2.6 6.3a2 2 0 0 1 1.5-2l3.1-.8Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
    menu: <><path d="M4 7h16M4 12h11M4 17h16" /></>,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  };
  return <svg aria-hidden="true" className={`header-icon header-icon--${name}`} viewBox="0 0 24 24">{paths[name]}</svg>;
}

const isMenu = (label: string): label is MenuName => label === "About" || label === "Services" || label === "Industries";

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState<MenuName | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [ink, setInk] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const closeTimer = useRef<number | undefined>(undefined);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});

  const activeLabel = navigation.find((item) => {
    if (isMenu(item.label)) {
      const m = menus[item.label];
      return pathname === m.allHref || m.items.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`));
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  })?.label ?? null;

  /* One underline glides between links: it follows the pointer or the open menu, and rests on the current page. */
  const target = hovered ?? openMenu ?? activeLabel;
  useLayoutEffect(() => {
    const el = target ? itemRefs.current[target] : null;
    const list = listRef.current;
    if (!el || !list) {
      setInk((prev) => ({ ...prev, on: false }));
      return;
    }
    const link = el.firstElementChild as HTMLElement | null;
    const box = (link ?? el).getBoundingClientRect();
    const base = list.getBoundingClientRect();
    setInk({ x: box.left - base.left + 14, w: Math.max(box.width - 28, 12), on: true });
  }, [target]);

  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  }, []);
  const open = (name: MenuName) => {
    cancelClose();
    setOpenMenu(name);
  };

  const closeAll = () => {
    cancelClose();
    setOpenMenu(null);
    setDrawerOpen(false);
    setHovered(null);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawerOpen]);

  const panel = openMenu ? menus[openMenu] : null;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contacts">
            <a href="tel:+12126951962"><HeaderIcon name="phone" />+1 (212) 695-1962</a>
            <a href="mailto:info@aretepartners.com"><HeaderIcon name="mail" />info@aretepartners.com</a>
            <span><HeaderIcon name="pin" />463 7th Ave, NY 10018, USA</span>
          </div>
          <div className="topbar-actions">
            {topbarSocials.length > 0 ? (
              <div className="topbar-socials" aria-label="Social links">
                {topbarSocials.map((social) => (
                  <a aria-label={social.label} href={social.href} key={social.label} rel="noopener noreferrer" target="_blank">
                    {social.glyph}
                  </a>
                ))}
              </div>
            ) : null}
            <Link className="topbar-cta" href="/contact-us">Book an Executive Discussion <HeaderIcon name="arrow" /></Link>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className={`container header-inner ${styles.inner}`} onMouseLeave={scheduleClose}>
          <Link className="brand brand--lockup" href="/" onClick={closeAll} aria-label="Arete Partners home">
            <Image
              alt=""
              className="brand-mark"
              height={240}
              priority
              src="/assets/arete-partners-icon.png"
              width={290}
            />
            {/* Wordmark drawn as SVG so all three lines share one exact width, like the printed logo. */}
            <svg aria-hidden="true" className="brand-wordmark" viewBox="0 0 220 56">
              <text className="brand-wordmark__name" lengthAdjust="spacing" textAnchor="middle" textLength="100" x="110" y="22">
                AR&Ecirc;TE
              </text>
              <line className="brand-wordmark__rule" x1="6" x2="58" y1="32.5" y2="32.5" />
              <line className="brand-wordmark__rule" x1="162" x2="214" y1="32.5" y2="32.5" />
              <text className="brand-wordmark__sub" lengthAdjust="spacing" textAnchor="middle" textLength="92" x="110" y="36.5">
                PARTNERS
              </text>
              <text className="brand-wordmark__tagline" lengthAdjust="spacing" textAnchor="middle" textLength="216" x="110" y="54">
                STRATEGY <tspan className="brand-wordmark__dot">&bull;</tspan> EXECUTION <tspan className="brand-wordmark__dot">&bull;</tspan> RESULTS
              </text>
            </svg>
          </Link>
          <nav aria-label="Primary navigation" className={styles.nav}>
            <ul className={styles.list} onMouseLeave={() => setHovered(null)} ref={listRef}>
              {navigation.map((item) => {
                const isActive = activeLabel === item.label;
                const ref = (el: HTMLLIElement | null) => {
                  itemRefs.current[item.label] = el;
                };
                if (isMenu(item.label)) {
                  const name = item.label;
                  return (
                    <li key={item.label} onMouseEnter={() => { setHovered(name); open(name); }} ref={ref}>
                      <button
                        aria-controls="primary-mega-panel"
                        aria-expanded={openMenu === name}
                        className={`${styles.link} ${isActive ? styles.current : ""} ${openMenu === name ? styles.openLink : ""}`}
                        onClick={() => setOpenMenu(openMenu === name ? null : name)}
                        type="button"
                      >
                        {item.label}
                        <svg aria-hidden="true" className={styles.chev} fill="none" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5" /></svg>
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.label} onMouseEnter={() => { setHovered(item.label); scheduleClose(); }} ref={ref}>
                    <Link
                      aria-current={isActive ? "page" : undefined}
                      className={`${styles.link} ${isActive ? styles.current : ""}`}
                      href={item.href}
                      onClick={closeAll}
                      onFocus={() => setOpenMenu(null)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <span aria-hidden="true" className={styles.ink} style={{ transform: `translateX(${ink.x}px)`, width: ink.w, opacity: ink.on ? 1 : 0 }} />
            </ul>
          </nav>

          <div className={styles.actions}>
            <Link className={styles.contact} href="/contact-us" onClick={closeAll}>
              Contact us
            </Link>
            <button
              aria-controls="mobile-drawer"
              aria-expanded={drawerOpen}
              aria-label="Open menu"
              className={styles.burger}
              onClick={() => setDrawerOpen(true)}
              type="button"
            >
              <HeaderIcon name="menu" />
            </button>
          </div>

          {panel && openMenu ? (
            <div
              className={styles.panel}
              id="primary-mega-panel"
              key={openMenu}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <div className={styles.panelIntro}>
                <p className={styles.panelName}>{openMenu}</p>
                <p className={styles.panelText}>{panel.intro}</p>
                {panel.allHref ? (
                  <Link className={styles.panelAll} href={panel.allHref} onClick={closeAll}>
                    {panel.allLabel}
                    <HeaderIcon name="arrow" />
                  </Link>
                ) : null}
              </div>
              <ul className={`${styles.panelGrid} ${openMenu === "Industries" ? styles.panelGridWide : ""}`}>
                {panel.items.map((child, index) => (
                  <li key={child.href} style={{ animationDelay: `${40 + index * 28}ms` }}>
                    <Link
                      aria-current={pathname === child.href ? "page" : undefined}
                      className={styles.item}
                      href={child.href}
                      onClick={closeAll}
                    >
                      <span className={styles.tile}><NavIcon name={child.icon} /></span>
                      <span className={styles.itemBody}>
                        <strong>{child.label}</strong>
                        <small>{child.text}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </header>

      <div
        aria-hidden={!drawerOpen}
        className={`${styles.scrim} ${drawerOpen ? styles.scrimOn : ""}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        aria-label="Site menu"
        aria-modal={drawerOpen || undefined}
        className={`${styles.drawer} ${drawerOpen ? styles.drawerOn : ""}`}
        id="mobile-drawer"
        inert={!drawerOpen}
        role="dialog"
      >
        <div className={styles.drawerTop}>
          <span className={styles.drawerHello}>Menu</span>
          <button aria-label="Close menu" className={styles.closeButton} onClick={() => setDrawerOpen(false)} type="button">
            <HeaderIcon name="close" />
          </button>
        </div>
        <ul className={styles.drawerList}>
          <li>
            <Link aria-current={pathname === "/" ? "page" : undefined} className={styles.drawerLink} href="/" onClick={closeAll}>Home</Link>
          </li>
          {navigation.map((item) => {
            if (isMenu(item.label)) {
              const name = item.label;
              const expanded = drawerSection === name;
              return (
                <li key={item.label}>
                  <button
                    aria-expanded={expanded}
                    className={`${styles.drawerLink} ${activeLabel === name ? styles.drawerCurrent : ""}`}
                    onClick={() => setDrawerSection(expanded ? null : name)}
                    type="button"
                  >
                    {item.label}
                    <svg aria-hidden="true" className={styles.chev} fill="none" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5" /></svg>
                  </button>
                  <div className={`${styles.drawerSub} ${expanded ? styles.drawerSubOn : ""}`}>
                    <ul>
                      {menus[name].allHref ? <li><Link className={styles.drawerChild} href={menus[name].allHref} onClick={closeAll}>{menus[name].allLabel}</Link></li> : null}
                      {menus[name].items.map((child) => (
                        <li key={child.href}>
                          <Link aria-current={pathname === child.href ? "page" : undefined} className={styles.drawerChild} href={child.href} onClick={closeAll}>
                            <NavIcon name={child.icon} />
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            }
            return (
              <li key={item.label}>
                <Link
                  aria-current={activeLabel === item.label ? "page" : undefined}
                  className={`${styles.drawerLink} ${activeLabel === item.label ? styles.drawerCurrent : ""}`}
                  href={item.href}
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Link aria-current={pathname === "/contact-us" ? "page" : undefined} className={styles.drawerLink} href="/contact-us" onClick={closeAll}>Contact us</Link>
          </li>
        </ul>
        <div className={styles.drawerFoot}>
          <Link className={styles.drawerBook} href="/contact-us" onClick={closeAll}>
            Book an executive discussion
            <HeaderIcon name="arrow" />
          </Link>
          <a className={styles.drawerMeta} href="tel:+12126951962"><HeaderIcon name="phone" />+1 (212) 695-1962</a>
          <a className={styles.drawerMeta} href="mailto:info@aretepartners.com"><HeaderIcon name="mail" />info@aretepartners.com</a>
        </div>
      </aside>
    </>
  );
}
