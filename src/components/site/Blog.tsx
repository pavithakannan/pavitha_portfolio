import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts, type BlogPost } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Generated cover art for an article. */
export function BlogCover({ post }: { post: BlogPost }) {
  return (
    <div
      aria-hidden="true"
      style={{
        backgroundImage: `radial-gradient(circle at 15% 20%, oklch(0.7 0.18 ${post.hue} / 55%), transparent 55%), radial-gradient(circle at 90% 90%, oklch(0.6 0.2 ${post.hue + 60} / 45%), transparent 60%)`,
      }}
      className="relative size-full overflow-hidden bg-card"
    >
      <div className="absolute inset-0 bg-grid opacity-70" />
      <span className="absolute right-4 bottom-2 font-display text-7xl font-bold text-foreground/10">
        {"</>"}
      </span>
    </div>
  );
}

export function Blog() {
  return (
    <section id="blog" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="05" label="Blog" title="Thoughts, Tutorials & Ideas" />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <article className="glass glow-hover group relative flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-1.5">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <div className="size-full transition-transform duration-500 group-hover:scale-110">
                    <BlogCover post={post} />
                  </div>
                  <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 font-mono text-[11px] text-primary">
                    {post.category}
                  </span>
                  {post.sample ? (
                    <span className="absolute top-3 right-3 rounded-full border border-dashed border-accent bg-background/80 px-3 py-1 font-mono text-[11px] text-accent">
                      Sample
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {post.readingMinutes} min read
                    </span>
                  </p>
                  <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-semibold text-primary after:absolute after:inset-0"
                  >
                    Read More
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
