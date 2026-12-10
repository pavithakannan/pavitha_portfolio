import { motion } from "motion/react";
import { Braces, Cloud, Cpu, LayoutTemplate, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

const icons: Record<string, LucideIcon> = {
  layout: LayoutTemplate,
  braces: Braces,
  cloud: Cloud,
  shield: ShieldCheck,
  wrench: Wrench,
  cpu: Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="Skills"
          title="My Tech Arsenal"
          intro="The languages, tools and platforms I work with."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const Icon = icons[group.icon] ?? Cpu;
            return (
              <Reveal key={group.title} delay={(gi % 3) * 0.08}>
                <article className="glass glow-hover group h-full rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + si * 0.05 }}
                        whileHover={{ y: -3 }}
                        className="rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-sm transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
