"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { site } from "@/lib/data";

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
        <p className="kicker">04 / Contact</p>
        <h2>Let’s talk.</h2>
        <div className="address">
          <a href={site.links.email}>{site.email}</a>
          <button className="round" onClick={copy} aria-label="Copy email address">
            {feedback === "Copied" ? <Check /> : <Copy />}
          </button>
          <span role="status">{feedback}</span>
        </div>
        <div className="actions">
          <a className="light pill" href={site.links.email}>Email me <Mail /></a>
          <a className="pill" target="_blank" rel="noreferrer"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`}>
            Open Gmail <ArrowUpRight />
          </a>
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
