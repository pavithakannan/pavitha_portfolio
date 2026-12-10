import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./primitives";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [enabled]);
  return active;
}

export function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const activeSection = useActiveSection(onHome);
  const active = onHome ? activeSection : "blog";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 sm:px-4",
          scrolled || open ? "glass shadow-lg" : "border border-transparent",
        )}
      >
        <Link to="/" hash="home" className="flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground">
            {profile.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold sm:block">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to="/"
                hash={item.id}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative block rounded-full px-3.5 py-2 text-sm transition-colors",
                  active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === item.id ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-primary/30 bg-primary/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume.url}
            download={profile.resume.fileName}
            className={cn(buttonStyles({ variant: "primary" }), "hidden min-h-10 px-4 sm:inline-flex")}
          >
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-border text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to="/"
                    hash={item.id}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-4 py-3 text-base",
                      active === item.id ? "bg-primary/10 text-primary" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume.url}
              download={profile.resume.fileName}
              onClick={() => setOpen(false)}
              className={cn(buttonStyles({ variant: "primary" }), "mt-2 w-full sm:hidden")}
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
