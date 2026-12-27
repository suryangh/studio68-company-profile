"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useTheme } from "./ThemeProvider";
import { CustomCursor } from "./CustomCursor";
import { AnimatedBorders } from "./AnimatedBorders";

const PUBLIC_NAV_ITEMS = [
  { label: "WORK", href: "/work" },
  { label: "EXPERTISE", href: "/expertise" },
  { label: "COMMONERS", href: "/commoners" },
  { label: "CAREERS", href: "/careers" },
  { label: "CONTACT", href: "/contact" },
];

export interface ShellUser {
  nama: string;
  nim: string;
  peran: string;
}

interface SiteShellProps {
  children: React.ReactNode;
  serverId: string;
  serverNumber: string;
  currentUser: ShellUser | null;
}

function formatBreadcrumb(pathname: string): { label: string; href: string }[] {
  const parts = pathname.split("/").filter(Boolean);
  const crumbs = [{ label: "HOME", href: "/" }];
  let acc = "";
  for (const part of parts) {
    acc += `/${part}`;
    crumbs.push({
      label: decodeURIComponent(part).replace(/-/g, " ").toUpperCase(),
      href: acc,
    });
  }
  return crumbs;
}

export function SiteShell({
  children,
  serverId,
  serverNumber,
  currentUser,
}: SiteShellProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";
  const crumbs = formatBreadcrumb(pathname);

  const authNavItem = currentUser
    ? { label: "DASHBOARD", href: "/dashboard" }
    : { label: "LOGIN", href: "/login" };

  const navItems = [...PUBLIC_NAV_ITEMS, authNavItem];

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Escape key closes mobile drawer and returns focus (R-26, R-32)
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Smooth vertical Lenis scroll & bottom-nav auto-hide on subpages
  useEffect(() => {
    if (isHome) {
      setNavHidden(false);
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY + 8) {
        setNavHidden(true);
      } else if (y < lastY - 8 || y < 80) {
        setNavHidden(false);
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [isHome]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Fixed Analog Film Grain Backdrop */}
      <div className="noise-layer" aria-hidden="true" />

      {/* Desktop Custom Morphing Cursor */}
      <CustomCursor />

      {/* Persistent Fixed Top Header (78px desktop / 70px mobile) */}
      <header className="site-header">
        <div className="site-header-inner">
          {/* Left: Dynamic Breadcrumb */}
          <nav aria-label="Breadcrumb" className="overflow-hidden min-w-0">
            <ol className="flex items-center gap-1.5 list-none m-0 p-0 font-tech text-xs sm:text-sm md:text-base uppercase truncate">
              {crumbs.map((c, idx) => (
                <li key={c.href} className="inline-flex items-center gap-1.5 min-w-0">
                  {idx > 0 && (
                    <span aria-hidden="true" style={{ color: "var(--mid-color)" }}>
                      /
                    </span>
                  )}
                  <Link
                    href={c.href}
                    className="no-underline hover:underline underline-offset-4 truncate"
                    style={{ color: "var(--fg-color)" }}
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          {/* Center: Geometric Studio 68 Wordmark */}
          <Link
            href="/"
            aria-label="Studio 68 Home"
            className="inline-flex items-center justify-center min-w-[48px] min-h-[44px] no-underline"
            style={{ color: "var(--fg-color)" }}
          >
            <svg
              width="52"
              height="30"
              viewBox="0 0 78 44"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="14" cy="22" r="13" fill="currentColor" />
              <circle cx="14" cy="22" r="5" fill="var(--bg-color)" />
              <path d="M29 9H42C49.18 9 55 14.82 55 22C55 29.18 49.18 35 42 35H29V9Z" fill="currentColor" />
              <circle cx="40" cy="24" r="4.5" fill="var(--bg-color)" />
              <path d="M77 9H64C56.82 9 51 14.82 51 22C51 29.18 56.82 35 64 35H77V9Z" fill="currentColor" />
              <circle cx="65" cy="17.5" r="3.2" fill="var(--bg-color)" />
              <circle cx="65" cy="26.5" r="3.2" fill="var(--bg-color)" />
            </svg>
          </Link>

          {/* Right: Load Balancer Instance Indicator + Login/Dashboard + Theme Dot + Mobile MENU */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 min-w-0">
            {/* Functional Load Balancer Instance Indicator (Required by assignment spec) */}
            <span
              className="font-tech inline-flex items-center justify-center px-2 sm:px-2.5 h-[32px] text-[11px] sm:text-xs font-medium uppercase border border-[#252424] on-yellow whitespace-nowrap"
              style={{ backgroundColor: "var(--accent-color)", color: "var(--black)" }}
              title={`Active Web Server Instance: ${serverId}`}
              aria-label={`Active Web Server Instance ${serverId}`}
            >
              <span className="hidden sm:inline">{serverId}</span>
              <span className="sm:hidden">#{serverNumber}</span>
            </span>

            <Link
              href={authNavItem.href}
              className="hidden md:inline-flex font-tech items-center justify-center min-h-[36px] px-3 text-xs uppercase no-underline border transition-colors hover:bg-[var(--accent-color)] hover:text-[#252424]"
              style={{
                borderColor: "var(--fg-color)",
                color: "var(--fg-color)",
              }}
            >
              {authNavItem.label}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-dot-btn shrink-0"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              aria-pressed={theme === "dark"}
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              <span className="sr-only">
                {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              </span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden font-tech inline-flex items-center justify-center min-h-[44px] px-3 text-xs uppercase rounded-[30px] border transition-colors shrink-0"
              style={{
                borderColor: "var(--fg-color)",
                backgroundColor: menuOpen ? "var(--accent-color)" : "transparent",
                color: menuOpen ? "var(--black)" : "var(--fg-color)",
              }}
            >
              {menuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
        <AnimatedBorders bottom />
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="lg:hidden fixed inset-x-0 bottom-0 z-[95] overflow-y-auto"
          style={{
            top: "var(--header-height)",
            backgroundColor: "var(--bg-color)",
            padding: "0 var(--side-padding)",
          }}
        >
          <div className="relative min-h-full flex flex-col justify-between pb-8">
            <AnimatedBorders left right />
            <nav aria-label="Mobile Primary">
              <ol className="list-none m-0 p-0">
                {[{ label: "HOME", href: "/" }, ...navItems].map((item, idx) => (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="font-tech flex items-center justify-between h-[68px] px-5 text-base uppercase no-underline transition-colors hover:bg-[var(--accent-color)] hover:text-[#252424]"
                      style={{ color: "var(--fg-color)" }}
                    >
                      <span className="text-xs opacity-60">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </Link>
                    <AnimatedBorders bottom />
                  </li>
                ))}
              </ol>
            </nav>

            <div className="relative px-5 py-6 flex flex-col gap-3">
              <div
                className="font-tech px-4 py-3 border text-xs uppercase flex items-center justify-between"
                style={{ borderColor: "var(--border-color)", color: "var(--mid-color)" }}
              >
                <span>ACTIVE INSTANCE</span>
                <span style={{ color: "var(--fg-color)" }}>{serverId}</span>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="font-tech w-full min-h-[48px] flex items-center justify-between px-4 border uppercase text-sm"
                style={{
                  borderColor: "var(--fg-color)",
                  color: "var(--fg-color)",
                  backgroundColor: "transparent",
                }}
              >
                <span>THEME MODE</span>
                <span>{theme === "dark" ? "DARK -> LIGHT" : "LIGHT -> DARK"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main
        id="main-content"
        className="relative z-10"
        style={
          isHome
            ? undefined
            : {
                paddingTop: "var(--header-height)",
                paddingBottom: "calc(var(--header-height) + 24px)",
              }
        }
      >
        {children}
      </main>

      {/* Persistent Desktop Bottom Navigation Bar (78px) */}
      <nav
        aria-label="Primary"
        className={`bottom-nav-wrapper ${navHidden ? "nav-hidden" : ""}`}
      >
        <AnimatedBorders top />
        <ul className="w-full flex items-center justify-between list-none m-0 p-0">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="kinetic-link"
                >
                  <span className="kinetic-link-idle">{item.label}</span>
                  <span className="kinetic-link-hover" aria-hidden="true">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
