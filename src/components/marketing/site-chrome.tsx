import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { StudioClock } from "@/components/marketing/editing-suite";
import { footerItems, menuItems, site, socials } from "@/lib/site";

function SiteLink({
  item,
  onClick,
}: {
  item: (typeof menuItems)[number];
  onClick?: () => void;
}) {
  return (
    <Link
      to={item.to}
      {...(item.hash ? { hash: item.hash } : {})}
      onClick={onClick}
      className="site-menu-link"
    >
      {item.label}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onDarkHero = pathname.startsWith("/work/") && pathname.length > "/work/".length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled || onDarkHero ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}>
        <Link
          to="/"
          hash="top"
          className="site-wordmark"
          aria-label={`${site.name} home`}
          onClick={() => setOpen(false)}
        >
          Rudol<span>X</span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "CLOSE" : "MENU"}</span>
          <span aria-hidden="true" className={`menu-icon${open ? " is-open" : ""}`}>
            <i />
            <i />
          </span>
        </button>
      </header>

      <nav
        id="site-navigation"
        className={`site-menu${open ? " site-menu-open" : ""}`}
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <div className="site-menu-inner">
          <p className="eyebrow text-cream/70">Find your way</p>
          <div className="site-menu-grid">
            {menuItems.map((item, index) => (
              <div className="site-menu-item" key={`${item.label}-${index}`}>
                <span className="menu-index">0{index + 1}</span>
                <SiteLink item={item} onClick={() => setOpen(false)} />
              </div>
            ))}
          </div>
          <p className="site-menu-note">Big ideas. Good people. Work that moves.</p>
        </div>
      </nav>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-intro">
          <span className="eyebrow text-cream/70">One good idea can change everything.</span>
          <h2 className="footer-heading">Let’s make<br />something matter.</h2>
          <Link to="/" hash="contact" className="round-link round-link-light">
            <span>Start a conversation</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="footer-links-grid">
          <div>
            <p className="eyebrow text-cream/60">Explore</p>
            <ul>
              {footerItems.map((item, index) => (
                <li key={`${item.label}-${index}`}>
                  <SiteLink item={item} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-cream/60">Find us around</p>
            <ul className="footer-socials">
              {socials.map((social) => (
                <li key={social.label}>{social.label}</li>
              ))}
            </ul>
            <p className="footer-social-note">Social links coming soon</p>
          </div>
        </div>
      </div>
      <div className="footer-contact-strip">
        <div>
          <span className="eyebrow">Phone</span>
          <a href={`tel:${site.phone}`}>{site.phone}</a>
        </div>
        <div>
          <span className="eyebrow">Email</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div>
          <span className="eyebrow">Address</span>
          <span>{site.address.length ? site.address.join(" ") : "Not provided"}</span>
        </div>
      </div>
      <div className="footer-wordmark" aria-label="RudolX">
        RUDOL<span>X</span>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <StudioClock />
        <span>Made for ideas with a little more spark.</span>
        <Link to="/" hash="top">Back to top ↑</Link>
      </div>
    </footer>
  );
}