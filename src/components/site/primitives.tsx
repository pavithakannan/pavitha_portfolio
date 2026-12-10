import { cva, type VariantProps } from "class-variance-authority";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-300 outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-primary text-primary-foreground shadow-[var(--shadow-glow-accent)] hover:brightness-110 hover:shadow-[var(--shadow-glow)]",
        outline:
          "glass text-foreground hover:border-primary/50 hover:text-primary hover:shadow-[var(--shadow-glow)]",
        ghost: "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);
export type ButtonVariant = VariantProps<typeof buttonStyles>["variant"];

/** Pulls its child slightly toward the pointer. Disabled automatically for reduced motion. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  return (
    <motion.span
      className={cn("inline-flex", className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.6, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
        <span className="text-muted-foreground">{index} /</span> {label}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-base text-muted-foreground">{intro}</p> : null}
    </Reveal>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full border border-border bg-secondary/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

const socialIcons: Record<string, LucideIcon> = { github: Github, linkedin: Linkedin, mail: Mail };
export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const Icon = socialIcons[name] ?? Mail;
  return <Icon className={className} aria-hidden="true" />;
}

/** Props for a link that leaves the site. mailto: links stay in the same tab. */
export function externalProps(url: string) {
  return url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
