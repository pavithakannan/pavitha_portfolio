import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

export function Certificates() {
  return (
    <section id="achievements" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="06" label="Certifications & Achievements" title="Learning Never Stops" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <article className="glass glow-hover flex h-full flex-col rounded-2xl p-6 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Award className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-primary uppercase">{c.type}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
                <p className="text-sm text-accent">{c.issuer}</p>
                <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-semibold text-primary"
                  >
                    View certificate
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
