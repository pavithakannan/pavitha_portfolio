import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { navItems, profile, socials } from "@/content/portfolio";
import { SocialIcon, externalProps } from "./primitives";

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-primary font-display text-sm font-bold text-primary-foreground">
              {profile.initials}
            </span>
            <span className="font-display font-semibold">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{profile.footerBlurb}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link to="/" hash={item.id} className="text-muted-foreground transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-start gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              {...externalProps(s.url)}
              aria-label={s.label}
              className="glass glow-hover grid size-11 place-items-center rounded-full text-muted-foreground hover:text-primary"
            >
              <SocialIcon name={s.icon} className="size-4.5" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} · Designed &amp; Developed with Passion by {profile.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass glow-hover inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-foreground"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
