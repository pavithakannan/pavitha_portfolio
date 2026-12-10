import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile, socials } from "@/content/portfolio";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, SocialIcon, buttonStyles, externalProps } from "./primitives";

type Field = keyof ContactInput;
const empty: ContactInput = { name: "", email: "", subject: "", message: "" };
const inputClass =
  "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-3 focus:ring-ring/25 aria-invalid:border-destructive";

export function Contact() {
  const send = useServerFn(submitContact);
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const mutation = useMutation({
    mutationFn: async (input: ContactInput) => {
      const result = await send({ data: input });
      if (!result.ok) throw new Error("not saved");
      return result;
    },
    onSuccess: () => setValues(empty),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  function field(name: Field, label: string, props: { type?: string; autoComplete?: string; textarea?: boolean }) {
    const error = errors[name];
    const common = {
      id: `contact-${name}`,
      name,
      value: values[name],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
      className: inputClass,
      onChange: (e: { target: { value: string } }) => {
        setValues((v) => ({ ...v, [name]: e.target.value }));
        if (mutation.isSuccess || mutation.isError) mutation.reset();
      },
    };
    return (
      <div>
        <label htmlFor={common.id} className="mb-2 block text-sm font-medium">
          {label}
        </label>
        {props.textarea ? (
          <textarea {...common} rows={5} maxLength={2000} className={cn(inputClass, "resize-y")} />
        ) : (
          <input {...common} type={props.type ?? "text"} autoComplete={props.autoComplete} />
        )}
        {error ? (
          <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <section id="contact" className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="07" label="Contact" title="Have an Idea? Let's Build Something." />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="glass h-full rounded-3xl p-6 sm:p-8">
              <p className="inline-flex items-center gap-2.5 text-sm font-medium">
                <span className="size-2.5 rounded-full bg-success" aria-hidden="true" />
                {profile.availability}
              </p>
              <p className="mt-4 text-muted-foreground">
                I'm open to internships, collaborations and interesting problems. Send a message here or reach me
                directly.
              </p>
              <ul className="mt-8 space-y-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      {...externalProps(s.url)}
                      className="glow-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-secondary/30 p-4"
                    >
                      <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                        <SocialIcon name={s.icon} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-xs text-muted-foreground uppercase">{s.label}</span>
                        <span className="block truncate font-medium">{s.handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="glass grid gap-5 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Name", { autoComplete: "name" })}
                {field("email", "Email", { type: "email", autoComplete: "email" })}
              </div>
              {field("subject", "Subject", {})}
              {field("message", "Message", { textarea: true })}
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={mutation.isPending} className={buttonStyles({ variant: "primary" })}>
                  {mutation.isPending ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )}
                  {mutation.isPending ? "Sending…" : "Send Message"}
                </button>
                <div role="status" aria-live="polite" className="text-sm">
                  {mutation.isSuccess ? (
                    <p className="flex items-center gap-2 text-success">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Message received. Thank you for reaching out.
                    </p>
                  ) : null}
                  {mutation.isError ? (
                    <p className="flex items-center gap-2 text-destructive">
                      <TriangleAlert className="size-4" aria-hidden="true" />
                      Your message could not be sent. Please try again or email me directly.
                    </p>
                  ) : null}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
