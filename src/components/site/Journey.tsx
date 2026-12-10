import { Award, Compass, FolderGit2, GraduationCap, Trophy, type LucideIcon } from "lucide-react";
import { journey, type JourneyKind } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Chip, Reveal, SectionHeading } from "./primitives";

const icons: Record<JourneyKind, LucideIcon> = {
  Education: GraduationCap,
  Project: FolderGit2,
  Certification: Award,
  Achievement: Trophy,
  Next: Compass,
};

export function Journey() {
  return (
    <section id="experience" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="03" label="Experience" title="My Journey So Far" />
        <ol className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-gradient-to-b before:from-primary before:via-accent before:to-transparent">
          {journey.map((item, i) => {
            const Icon = icons[item.kind];
            const next = item.kind === "Next";
            return (
              <li key={item.title} className="relative pl-14 sm:pl-16">
                <span
                  className={cn(
                    "absolute top-1 left-0 grid size-10 place-items-center rounded-full border bg-background text-primary shadow-[var(--shadow-glow)]",
                    next ? "border-dashed border-accent text-accent" : "border-primary/50",
                  )}
                >
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <Reveal delay={Math.min(i * 0.05, 0.2)}>
                  <article className={cn("glass glow-hover rounded-2xl p-5 sm:p-6", next && "border-dashed")}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs tracking-widest text-primary uppercase">{item.kind}</span>
                      <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold sm:text-xl">{item.title}</h3>
                    <p className="text-sm text-accent">{item.organization}</p>
                    <p className="mt-3 text-sm text-muted-foreground sm:text-base">{item.description}</p>
                    {item.skills.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.skills.map((s) => (
                          <Chip key={s}>{s}</Chip>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
