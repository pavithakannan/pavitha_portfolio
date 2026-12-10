import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Download, Pause, Play, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Magnetic, buttonStyles } from "./primitives";

function TypedRoles() {
  const reduce = useReducedMotion();
  const roles = profile.roles;
  const [paused, setPaused] = useState(false);
  const [state, setState] = useState({ index: 0, length: roles[0]?.length ?? 0, deleting: false });
  const word = roles[state.index] ?? "";

  useEffect(() => {
    if (paused || reduce) return;
    const atEnd = !state.deleting && state.length === word.length;
    const atStart = state.deleting && state.length === 0;
    const delay = atEnd ? 1800 : atStart ? 350 : state.deleting ? 35 : 70;
    const timer = setTimeout(() => {
      setState((s) => {
        if (atEnd) return { ...s, deleting: true };
        if (atStart) return { index: (s.index + 1) % roles.length, length: 0, deleting: false };
        return { ...s, length: s.length + (s.deleting ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [state, paused, reduce, word.length, roles.length]);

  return (
    <div className="mt-6 flex items-center gap-3">
      <p className="font-mono text-base text-primary sm:text-lg" aria-label={roles.join(", ")}>
        <span className="text-muted-foreground">&gt; </span>
        <span aria-hidden="true">{word.slice(0, state.length)}</span>
        <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-caret bg-primary" />
      </p>
      {reduce ? null : (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play role animation" : "Pause role animation"}
          className="grid size-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      )}
    </div>
  );
}

const terminalLines = [
  { prompt: true, text: "whoami" },
  { prompt: false, text: "pavitha · full stack developer" },
  { prompt: true, text: "cat stack.txt" },
  { prompt: false, text: "java  python  javascript  linux" },
  { prompt: true, text: "docker ps --format '{{.Names}}'" },
  { prompt: false, text: "ctf-shell-challenge   health-monitor" },
  { prompt: true, text: "git commit -m \"ship it\"" },
];

const floating = [
  { label: "Java", className: "top-[2%] left-[4%]", delay: "0s" },
  { label: "Python", className: "top-[14%] right-[0%]", delay: "-2s" },
  { label: "Docker", className: "bottom-[20%] left-[-2%]", delay: "-4s" },
  { label: "Linux", className: "bottom-[2%] right-[8%]", delay: "-1s" },
  { label: "Git", className: "top-[46%] right-[-4%]", delay: "-5s" },
  { label: "JS", className: "top-[-6%] left-[52%]", delay: "-3s" },
];

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none">
      <div className="absolute inset-6 rounded-full bg-gradient-primary opacity-25 blur-3xl" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 14, rotateY: -14 }}
        animate={{ opacity: 1, y: 0, rotateX: 6, rotateY: -8 }}
        whileHover={{ rotateX: 0, rotateY: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
        className="glass relative overflow-hidden rounded-2xl shadow-[var(--shadow-glow-accent)]"
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-destructive/80" />
          <span className="size-3 rounded-full bg-chart-5/80" />
          <span className="size-3 rounded-full bg-success/80" />
          <span className="ml-3 font-mono text-xs text-muted-foreground">pavitha@dev: ~</span>
        </div>
        <div className="space-y-2 px-4 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
          {terminalLines.map((line, i) => (
            <motion.p
              key={line.text}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.28, duration: 0.3 }}
              className={cn("break-words", line.prompt ? "text-foreground" : "text-primary/90")}
            >
              {line.prompt ? <span className="text-accent">$ </span> : null}
              {line.text}
            </motion.p>
          ))}
          <p className="text-foreground">
            <span className="text-accent">$ </span>
            <span className="inline-block h-4 w-2 translate-y-0.5 animate-caret bg-primary" />
          </p>
        </div>
      </motion.div>
      {floating.map((f) => (
        <span
          key={f.label}
          aria-hidden="true"
          style={{ animationDelay: f.delay }}
          className={cn(
            "glass absolute hidden animate-float rounded-xl px-3 py-1.5 font-mono text-xs text-primary shadow-[var(--shadow-glow)] sm:block",
            f.className,
          )}
        >
          {f.label}
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 600], [0, 70]);

  return (
    <section id="home" className="relative px-5 pt-32 pb-20 sm:px-8 md:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-success" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-7 font-mono text-sm tracking-[0.3em] text-muted-foreground uppercase"
          >
            Hello, I'm <span className="text-primary">{profile.firstName}</span>
          </motion.p>

          <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl xl:text-7xl">
            {profile.headline.split(" ").map((w, i) => (
              <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: [0.21, 0.6, 0.35, 1] }}
                  className={cn("inline-block pr-[0.25em]", i >= 4 && "text-gradient")}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <TypedRoles />
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{profile.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Link to="/" hash="projects" className={buttonStyles({ variant: "primary" })}>
                  Explore My Work
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume.url}
                  download={profile.resume.fileName}
                  className={buttonStyles({ variant: "outline" })}
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Resume
                </a>
              </Magnetic>
              <Magnetic>
                <Link to="/" hash="contact" className={buttonStyles({ variant: "ghost" })}>
                  <Send className="size-4" aria-hidden="true" />
                  Let's Connect
                </Link>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <motion.div style={{ y: visualY }}>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
