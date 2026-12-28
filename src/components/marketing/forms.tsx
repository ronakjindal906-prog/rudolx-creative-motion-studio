import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { joinWorkshop, sendContact } from "@/lib/submissions.functions";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "");
}

export function ContactForm() {
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; text: string }>({
    type: "idle",
    text: "",
  });
  const submitContact = useServerFn(sendContact);
  const mutation = useMutation({ mutationFn: submitContact });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = value(data, "name").trim();
    const email = value(data, "email").trim();
    const message = value(data, "message").trim();
    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Please fill in your name, email, and message." });
      return;
    }
    setStatus({ type: "idle", text: "" });
    try {
      const result = await mutation.mutateAsync({
        data: {
          name,
          email,
          phone: value(data, "phone"),
          message,
          trap: value(data, "website"),
        },
      });
      if (!result.ok) {
        setStatus({ type: "error", text: "We couldn't save that just now. Please try again." });
        return;
      }
      form.reset();
      setStatus({ type: "success", text: "Thanks — your message is saved. We’ll be in touch." });
    } catch {
      setStatus({ type: "error", text: "We couldn't save that just now. Please try again." });
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Your name</span>
          <input autoComplete="name" maxLength={120} name="name" placeholder="Name" required />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input autoComplete="email" maxLength={200} name="email" placeholder="you@example.com" required type="email" />
        </label>
        <label className="form-field form-field-wide">
          <span>Phone (optional)</span>
          <input autoComplete="tel" maxLength={40} name="phone" placeholder="A number we can reach you on" type="tel" />
        </label>
        <label className="form-field form-field-wide">
          <span>What are you dreaming up?</span>
          <textarea maxLength={4000} name="message" placeholder="Tell us a little about it..." required rows={4} />
        </label>
      </div>
      <label className="form-honeypot" aria-hidden="true">
        Leave this field empty
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      <div className="form-submit-row">
        <p className={`form-status${status.type !== "idle" ? ` is-${status.type}` : ""}`} role="status" aria-live="polite">
          {status.text}
        </p>
        <button className="form-submit" disabled={mutation.isPending} type="submit">
          {mutation.isPending ? "Sending…" : "Send message"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}

export function WorkshopForm() {
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; text: string }>({
    type: "idle",
    text: "",
  });
  const submitWorkshop = useServerFn(joinWorkshop);
  const mutation = useMutation({ mutationFn: submitWorkshop });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = value(data, "firstName").trim();
    const lastName = value(data, "lastName").trim();
    const email = value(data, "email").trim();
    if (!firstName || !lastName || !email) {
      setStatus({ type: "error", text: "Please fill in your name and email address." });
      return;
    }
    setStatus({ type: "idle", text: "" });
    try {
      const result = await mutation.mutateAsync({
        data: {
          firstName,
          lastName,
          email,
          phone: value(data, "phone"),
          organisation: value(data, "organisation"),
          describesYou: value(data, "describesYou"),
          question: value(data, "question"),
          trap: value(data, "website"),
        },
      });
      if (!result.ok) {
        setStatus({ type: "error", text: "We couldn't save that just now. Please try again." });
        return;
      }
      form.reset();
      setStatus({ type: "success", text: "Thanks — your workshop interest is saved." });
    } catch {
      setStatus({ type: "error", text: "We couldn't save that just now. Please try again." });
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>First name</span>
          <input autoComplete="given-name" maxLength={120} name="firstName" placeholder="First name" required />
        </label>
        <label className="form-field">
          <span>Last name</span>
          <input autoComplete="family-name" maxLength={120} name="lastName" placeholder="Last name" required />
        </label>
        <label className="form-field form-field-wide">
          <span>Email address</span>
          <input autoComplete="email" maxLength={200} name="email" placeholder="you@example.com" required type="email" />
        </label>
        <label className="form-field">
          <span>Phone (optional)</span>
          <input autoComplete="tel" maxLength={40} name="phone" placeholder="Phone" type="tel" />
        </label>
        <label className="form-field">
          <span>Organisation (optional)</span>
          <input autoComplete="organization" maxLength={200} name="organisation" placeholder="Your team or company" />
        </label>
        <label className="form-field form-field-wide">
          <span>What do you do?</span>
          <input maxLength={100} name="describesYou" placeholder="Founder, marketer, maker..." />
        </label>
        <label className="form-field form-field-wide">
          <span>What would you like to learn?</span>
          <textarea maxLength={2000} name="question" placeholder="A topic, a challenge, or a question..." rows={4} />
        </label>
      </div>
      <label className="form-honeypot" aria-hidden="true">
        Leave this field empty
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      <div className="form-submit-row">
        <p className={`form-status${status.type !== "idle" ? ` is-${status.type}` : ""}`} role="status" aria-live="polite">
          {status.text}
        </p>
        <button className="form-submit" disabled={mutation.isPending} type="submit">
          {mutation.isPending ? "Sending…" : "Send interest"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}