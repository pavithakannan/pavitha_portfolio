<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio rules
- All personal content (name, bio, skills, journey, projects, articles, certificates, links, resume) lives in `src/content/portfolio.ts`; components read from it and never hardcode personal facts. Why: the owner edits one file.
- Links render only when their URL is set (`repoUrl`, `demoUrl`, certificate `url`); never ship a dead or invented link. Why: owner requirement.
- Shared chrome (background, navbar, footer) is mounted in `__root.tsx`; section components live in `src/components/site/`. Why: the blog article route reuses them.
- Contact form writes go through `submitContact` (`src/lib/contact.functions.ts`) into `contact_submissions` with the admin client; the table has no anon/authenticated access. Why: visitors must never read submissions.
- Timer-driven or looping motion must stop under `prefers-reduced-motion` and, when it changes text, have a pause control. Why: accessibility.
