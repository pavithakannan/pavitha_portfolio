import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, ExternalLink, Github } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { projectCategories, projects, type Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Chip, SectionHeading, buttonStyles } from "./primitives";

/** Generated preview art, used until a project has a real screenshot in imageUrl. */
function ProjectPreview({ project }: { project: Project }) {
  if (project.imageUrl) {
    return <img src={project.imageUrl} alt="" loading="lazy" className="size-full object-cover" />;
  }
  const bars = [40, 72, 55, 88, 63, 95, 48, 76];
  return (
    <div
      aria-hidden="true"
      className="relative size-full bg-[radial-gradient(circle_at_20%_10%,color-mix(in_oklab,var(--primary)_28%,transparent),transparent_55%),radial-gradient(circle_at_90%_100%,color-mix(in_oklab,var(--accent)_35%,transparent),transparent_55%)] p-5"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background/70">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2 rounded-full bg-destructive/70" />
          <span className="size-2 rounded-full bg-chart-5/70" />
          <span className="size-2 rounded-full bg-success/70" />
        </div>
        {project.preview === "dashboard" ? (
          <div className="grid flex-1 grid-cols-[1fr_2fr] gap-3 p-3">
            <div className="space-y-2">
              {["bg-success", "bg-success", "bg-chart-5", "bg-success"].map((c, i) => (
                <div key={i} className="flex items-center gap-2 rounded-md bg-secondary/60 px-2 py-1.5">
                  <span className={cn("size-1.5 rounded-full", c)} />
                  <span className="h-1.5 flex-1 rounded bg-muted-foreground/30" />
                </div>
              ))}
            </div>
            <div className="flex items-end gap-1.5 rounded-md bg-secondary/40 p-2">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-sm bg-gradient-primary opacity-80" />
              ))}
            </div>
          </div>
        ) : project.preview === "terminal" ? (
          <div className="flex-1 space-y-1.5 p-3 font-mono text-[10px] leading-relaxed text-primary/90">
            <p><span className="text-accent">$</span> ssh player@challenge</p>
            <p className="text-muted-foreground">Welcome. Find the flag.</p>
            <p><span className="text-accent">$</span> ls -la /home/player</p>
            <p className="text-muted-foreground">.hidden  notes.txt  vault/</p>
            <p><span className="text-accent">$</span> cat .hidden</p>
            <p className="text-success">flag{'{'}••••••••{'}'}</p>
          </div>
        ) : project.preview === "api" ? (
          <div className="flex-1 space-y-2 p-3 font-mono text-[10px]">
            {["GET", "POST", "PUT", "DELETE"].map((m, i) => (
              <div key={m} className="flex items-center gap-2 rounded-md bg-secondary/60 px-2 py-1.5">
                <span className={cn("w-10 font-semibold", i % 2 ? "text-accent" : "text-primary")}>{m}</span>
                <span className="h-1.5 flex-1 rounded bg-muted-foreground/30" />
                <span className="text-success">200</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 space-y-3 p-3">
            <div className="h-2 w-1/3 rounded bg-gradient-primary" />
            <div className="h-10 rounded-md bg-secondary/60" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-12 rounded-md bg-secondary/60" />
              <div className="h-12 rounded-md bg-primary/20" />
              <div className="h-12 rounded-md bg-secondary/60" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.repoUrl && !project.demoUrl) {
    return <p className="text-sm text-muted-foreground">Source code and live demo links have not been added yet.</p>;
  }
  return (
    <div className="flex flex-wrap gap-3">
      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "outline" })}>
          <Github className="size-4" aria-hidden="true" />
          GitHub
        </a>
      ) : null}
      {project.demoUrl ? (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "primary" })}>
          <ExternalLink className="size-4" aria-hidden="true" />
          Live Demo
        </a>
      ) : null}
    </div>
  );
}

export function Projects() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All Projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter((p) => category === "All Projects" || p.category === category);

  return (
    <section id="projects" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" label="Projects" title="Things I've Built" />

        <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "relative min-h-11 rounded-full px-4 text-sm font-medium transition-colors",
                category === c ? "text-primary-foreground" : "glass text-muted-foreground hover:text-foreground",
              )}
            >
              {category === c ? (
                <motion.span layoutId="project-filter" className="absolute inset-0 -z-10 rounded-full bg-gradient-primary" />
              ) : null}
              {c}
            </button>
          ))}
        </div>

        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                <article className="glass glow-hover group flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-1.5">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <div className="size-full transition-transform duration-500 group-hover:scale-110">
                      <ProjectPreview project={project} />
                    </div>
                    <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 font-mono text-[11px] text-primary">
                      {project.category}
                    </span>
                    {project.sample ? (
                      <span className="absolute top-3 right-3 rounded-full border border-dashed border-accent bg-background/80 px-3 py-1 font-mono text-[11px] text-accent">
                        Sample
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold">{project.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-4 text-sm font-semibold text-primary"
                    >
                      View Project
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="glass max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {selected ? (
            <>
              <div className="aspect-[16/9] overflow-hidden rounded-xl">
                <ProjectPreview project={selected} />
              </div>
              <DialogHeader className="text-left">
                <p className="font-mono text-xs tracking-widest text-primary uppercase">
                  {selected.category}
                  {selected.sample ? " · Sample entry" : ""}
                </p>
                <DialogTitle className="font-display text-2xl">{selected.name}</DialogTitle>
                <DialogDescription className="text-base">{selected.description}</DialogDescription>
              </DialogHeader>
              <div>
                <h4 className="text-sm font-semibold">Main features</h4>
                <ul className="mt-3 space-y-2">
                  {selected.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <ProjectLinks project={selected} />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
