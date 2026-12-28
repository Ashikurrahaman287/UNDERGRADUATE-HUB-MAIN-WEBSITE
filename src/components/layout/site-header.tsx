"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import { mainNavigation } from "@/content/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("mobile-menu-open");

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("mobile-menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 961px)");
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => desktopQuery.removeEventListener("change", handleDesktopChange);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <MotionConfig reducedMotion="user">
    <header className="site-header">
      <div className="site-header__inner page-container">
        <Link
          aria-label="Undergraduate HUB home"
          className="brand-lockup"
          href="/"
          onClick={closeMenu}
        >
          <span className="brand-lockup__mark" aria-hidden="true">
            <Image
              src="/images/brand/White UH Monogram Emblem.png"
              alt=""
              fill
              sizes="36px"
              priority
            />
          </span>
          <span className="brand-lockup__copy">
            <span className="brand-lockup__name">UNDERGRADUATE HUB</span>
            <span className="brand-lockup__descriptor">Independent venture group</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="primary-navigation">
          {mainNavigation.map((item) => {
            const active = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mobile-menu-trigger"
          onClick={() => setMenuOpen((open) => !open)}
          ref={triggerRef}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          <span>Menu</span>
        </button>
      </div>

      <motion.div
        animate={menuOpen
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: -8 }}
        aria-hidden={!menuOpen}
        className="mobile-navigation-shell"
        data-open={menuOpen}
        id="mobile-navigation"
        initial={false}
        ref={panelRef}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav aria-label="Mobile navigation" className="mobile-navigation page-container">
          {mainNavigation.map((item, index) => {
            const active = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </motion.div>
    </header>
    </MotionConfig>
  );
}
