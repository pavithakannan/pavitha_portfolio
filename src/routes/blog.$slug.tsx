import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import { BlogCover, formatDate } from "@/components/site/Blog";
import { buttonStyles } from "@/components/site/primitives";
import { blogPosts, profile } from "@/content/portfolio";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — ${profile.name}` },
            { name: "description", content: loaderData.description },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.description },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
          ],
        }
      : { meta: [{ title: `Article — ${profile.name}` }, { name: "robots", content: "noindex" }] },
  component: Article,
  notFoundComponent: () => (
    <Message title="Article not found" text="This article doesn't exist or has been moved." />
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Message title="This article didn't load" text={error instanceof Error ? error.message : "Please try again."} />
  ),
});

function Message({ title, text }: { title: string; text: string }) {
  return (
    <main className="mx-auto max-w-xl px-5 pt-40 pb-24 text-center">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="mt-3 text-muted-foreground">{text}</p>
      <Link to="/" hash="blog" className={buttonStyles({ variant: "outline", className: "mt-8" })}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to articles
      </Link>
    </main>
  );
}

function Article() {
  const post = Route.useLoaderData();
  return (
    <main className="px-5 pt-32 pb-20 sm:px-8">
      <article className="mx-auto max-w-3xl">
        <Link
          to="/"
          hash="blog"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All articles
        </Link>
        <p className="mt-6 font-mono text-xs tracking-[0.3em] text-primary uppercase">
          {post.category}
          {post.sample ? " · Sample article" : ""}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
        <p className="mt-5 flex flex-wrap items-center gap-4 font-mono text-sm text-muted-foreground">
          <span>{profile.name}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" />
            {post.readingMinutes} min read
          </span>
        </p>
        <div className="mt-8 aspect-[16/7] overflow-hidden rounded-3xl border border-border">
          <BlogCover post={post} />
        </div>
        <div className="glass mt-8 space-y-6 rounded-3xl p-6 text-lg leading-relaxed text-muted-foreground sm:p-10">
          <p className="text-xl text-foreground">{post.description}</p>
          {post.body.map((block) => (
            <section key={block.text}>
              {block.heading ? <h2 className="mb-2 text-2xl font-semibold text-foreground">{block.heading}</h2> : null}
              <p>{block.text}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
