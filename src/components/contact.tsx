"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, LoaderCircle, Mail } from "lucide-react";
import { site } from "@/lib/data";

const endpoint = `https://formsubmit.co/${site.email}`;
type Delivery = "idle" | "sending" | "waiting" | "sent" | "error" | "pending";

function MessageForm() {
  const [status, setStatus] = useState<Delivery>("idle");
  const sending = status === "sending" || status === "waiting";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get("_honey")) return;

    for (const key of ["name", "email", "message"]) {
      const value = String(fields.get(key) ?? "").trim();
      if (!value) {
        const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
        field.setCustomValidity("Please enter more than spaces.");
        field.reportValidity();
        return;
      }
      fields.set(key, value);
    }

    setStatus("sending");
    const controller = new AbortController();
    const slow = setTimeout(() => setStatus("waiting"), 8000);
    const timeout = setTimeout(() => controller.abort(), 95000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fields,
        signal: controller.signal,
      });
      const result = await response.json();
      if (/activat|confirm your email/i.test(result.message ?? "")) {
        setStatus("pending");
      } else if (response.ok && (result.success === true || result.success === "true")) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(slow);
      clearTimeout(timeout);
    }
  }

  return (
    <form className="message-form" aria-label="Send a message" action={endpoint} method="post"
      onSubmit={submit} onInput={event => {
        const field = event.target as HTMLInputElement | HTMLTextAreaElement;
        field.setCustomValidity("");
        if (!sending) setStatus("idle");
      }}>
      <input type="hidden" name="_subject" value="New message from Rohan’s portfolio" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
      <div className="sender">
        <label>Your name
          <input name="name" placeholder="Full name" autoComplete="name" maxLength={100} required readOnly={sending} />
        </label>
        <label>Email address
          <input type="email" name="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required readOnly={sending} />
        </label>
      </div>
      <label>Message
        <textarea name="message" placeholder="What would you like to talk about?" rows={5} maxLength={4000} required readOnly={sending} />
      </label>
      <div className="send-row">
        <button className="light pill" type="submit" disabled={sending} aria-busy={sending}>
          {sending ? <>Sending… <LoaderCircle className="animate-spin" /></> :
            <>Send message <ArrowUpRight /></>}
        </button>
        <p>Sending via <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noreferrer">FormSubmit</a> can take a minute.</p>
      </div>
      <p role="status" className="delivery" data-state={status}>
        {status === "waiting" && "Still sending. Please keep this tab open until you see confirmation."}
        {status === "sent" && "Thanks! Your message was submitted."}
        {status === "error" && "Submission couldn’t be confirmed. Please try again or email me directly."}
        {status === "pending" && "Email delivery is awaiting activation. Please use my email address for now."}
      </p>
    </form>
  );
}

export function Contact() {
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setFeedback("Copied");
    } catch {
      setFeedback("Select the email address to copy it.");
    }
    setTimeout(() => setFeedback(""), 3000);
  }
  return (
    <footer id="contact" className="block-section">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <p className="kicker">04 / Contact</p>
            <h2>Let’s talk.</h2>
            <p className="invitation">Have a project in mind or a question about my work? Send me a note.</p>
            <div className="address">
              <a href={site.links.email}>{site.email}</a>
              <button className="round" onClick={copy} aria-label="Copy email address">
                {feedback === "Copied" ? <Check /> : <Copy />}
              </button>
              <span role="status">{feedback}</span>
            </div>
            <div className="actions email-options">
              <a className="pill" href={site.links.email}>Email me <Mail /></a>
              <a className="pill" target="_blank" rel="noreferrer"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`}>
                Open Gmail <ArrowUpRight />
              </a>
            </div>
          </div>
          <MessageForm />
        </div>
        <div className="footer-links">
          <span>© {new Date().getFullYear()} Rohan Kumar</span>
          <div>
            <a href={site.links.github}>GitHub</a>
            <a href={site.links.linkedin}>LinkedIn</a>
            <a href={site.links.kaggle}>Kaggle</a>
          </div>
          <a href="#home" className="round" aria-label="Back to top"><ArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
