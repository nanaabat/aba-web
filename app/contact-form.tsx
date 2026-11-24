"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, t: started.current }),
      });
      if (res.ok) { setState("sent"); form.reset(); return; }
      const j = await res.json().catch(() => ({}));
      setError(
        j.error === "invalid" ? "Please add your name, a valid email, and a message."
        : j.error === "rate_limited" ? "Thank you. We have received several messages from you recently; please try again later."
        : "The form is not accepting messages right now. Please try again soon.",
      );
      setState("error");
    } catch {
      setError("Something went wrong sending your message. Please try again."); setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="contact-done" role="status">
        <p className="statement statement--sm">Thank you.</p>
        <p>Your message has reached Aba. We read every note.</p>
        <button type="button" className="pill" onClick={() => setState("idle")}>Send another</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="field field--wide">
        <label htmlFor="cf-org">Organization <span>(optional)</span></label>
        <input id="cf-org" name="organization" autoComplete="organization" maxLength={160} />
      </div>
      <div className="field field--wide">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={5} required maxLength={5000} />
      </div>
      <div className="field-hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-actions">
        <button className="pill pill--dark" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"} <span aria-hidden="true">→</span>
        </button>
        <p className="form-error" role="alert" aria-live="polite">{error}</p>
      </div>
    </form>
  );
}
