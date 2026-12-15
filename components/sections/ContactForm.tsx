"use client";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/Button";
import { profile } from "@/lib/data";

const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Field = "name" | "email" | "message";
type Status = { state: "idle" | "sending" } | { state: "sent"; text: string; reply: string } | { state: "failed" };

function validate(v: Record<Field, string>) {
  const errors: Partial<Record<Field, string>> = {};
  if (v.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "Please enter a valid email address.";
  if (v.message.length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

const input = "w-full rounded-2xl border border-line bg-surface-2 px-4 py-3 text-base aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (data.get("botcheck")) return;

    if (!key) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`);
      setStatus({ state: "sent", text: values.message, reply: "Your email app should open with this message. Press send there to deliver it." });
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject: `Portfolio message from ${values.name}`, ...values }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ state: "sent", text: values.message, reply: "Message delivered. I'll get back to you by email." });
    } catch {
      setStatus({ state: "failed" });
    }
  }

  const field = (name: Field) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] && <p id={`contact-${name}-error`} className="mt-1 text-sm text-red-700 dark:text-red-400">{errors[name]}</p>;

  return (
    <>
      <div aria-live="polite" className="space-y-2">
        {status.state === "sent" && (
          <>
            <p className="pop-in ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-br-md bg-accent px-4 py-3 text-on-accent">{status.text}</p>
            <p className="pop-in w-fit max-w-[85%] rounded-3xl rounded-bl-md border border-line bg-surface-2 px-4 py-3">{status.reply}</p>
          </>
        )}
        {status.state === "failed" && (
          <p className="w-fit rounded-3xl rounded-bl-md border border-red-500 px-4 py-3">
            That didn&apos;t send. Please email {profile.email} instead.
          </p>
        )}
      </div>

      <form noValidate onSubmit={submit} className="mt-4 space-y-3 border-t border-line pt-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1 block text-sm">Name</label>
            <input {...field("name")} autoComplete="name" className={input} />
            {error("name")}
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1 block text-sm">Email</label>
            <input {...field("email")} type="email" autoComplete="email" className={input} />
            {error("email")}
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1 block text-sm">Message</label>
          <textarea {...field("message")} rows={4} data-lenis-prevent className={input} />
          {error("message")}
        </div>
        <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
        <button type="submit" disabled={status.state === "sending"} className={buttonClass("primary", "w-full")}>
          {status.state === "sending" ? "Sending…" : "Send message"} <Send aria-hidden className="size-4" />
        </button>
      </form>
    </>
  );
}
