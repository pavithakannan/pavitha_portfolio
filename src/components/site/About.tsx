import { BookOpen, Code2, Puzzle, Sparkles, type LucideIcon } from "lucide-react";
import { about, profile } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

const icons: Record<string, LucideIcon> = { code: Code2, puzzle: Puzzle, book: BookOpen, spark: Sparkles };

export function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" label="About" title="More Than Just Code." />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-primary opacity-30 blur-2xl" aria-hidden="true" />
              <div className="relative rounded-[2rem] bg-gradient-primary p-px">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1px)] bg-card">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="grid size-full place-items-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_60%),radial-gradient(circle_at_80%_90%,color-mix(in_oklab,var(--accent)_28%,transparent),transparent_55%)]">
                      <span className="text-gradient font-display text-8xl font-bold">{profile.initials}</span>
                    </div>
                  )}
                  <span className="absolute top-4 left-4 size-6 rounded-tl-lg border-t-2 border-l-2 border-primary" aria-hidden="true" />
                  <span className="absolute right-4 bottom-4 size-6 rounded-br-lg border-r-2 border-b-2 border-accent" aria-hidden="true" />
                </div>
              </div>
              <dl className="glass mt-5 grid gap-3 rounded-2xl p-5 text-sm">
                {about.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <dt className="font-mono text-xs text-muted-foreground uppercase">{f.label}</dt>
                    <dd className="text-right font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div>
            <Reveal className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {about.paragraphs.map((p, i) => (
                <p key={p} className={i === 0 ? "text-foreground" : undefined}>
                  {p}
                </p>
              ))}
            </Reveal>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {about.cards.map((card, i) => {
                const Icon = icons[card.icon] ?? Code2;
                return (
                  <Reveal key={card.title} delay={i * 0.08}>
                    <article className="glass glow-hover h-full rounded-2xl p-5 hover:-translate-y-1">
                      <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{card.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
