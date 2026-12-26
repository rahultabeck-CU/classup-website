import { FEEDBACK_URL, feedbackMessage } from "@/components/ClassUpUI";
import React, { useState } from "react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { Breadcrumb } from "@/components/ClassUpUI";
import { DIAGNOSTIC_URL, CTA_LABEL } from "@/lib/classup";
import { SEO } from "@/components/SEO";

// ============================================================
// CONTACT PAGE
// ============================================================
export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const r = await fetch(FEEDBACK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: form.subject === "bug" ? "problem" : form.subject === "feedback" ? "feedback" : "question",
          channel: "text",
          message: feedbackMessage(`Contact form${form.subject ? ` (${form.subject})` : ""} from ${form.name.trim()}: ${form.message.trim()}`),
          contactEmail: form.email.trim(),
          page: "/contact",
        }),
      });
      if (!r.ok) throw new Error("failed");
      setSubmitted(true);
    } catch {
      setError("That didn't send. Please email rahul@classup.com.au instead.");
    } finally {
      setSending(false);
    }
  };

  return (
    <PageLayout>
      <SEO
        title="Contact ClassUp"
        description="Get in touch with the ClassUp team. We are a small team based in Melbourne, Australia."
        canonicalPath="/contact"
      />
      <section className="cu-section" style={{ paddingTop: 32 }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="cu-eyebrow mb-4">CONTACT</div>
          <h1 className="cu-h1 mb-4">We read every email.</h1>
          <p className="cu-body-large mb-8">
            Questions, feedback, a bug, or just want to say hi? We reply within 24 hours on business days.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }} className="contact-grid">
            <div>
              {submitted ? (
                <div style={{ background: "#EAF3DE", borderRadius: 20, padding: "32px", textAlign: "center" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>✓</div>
                  <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 800, color: "#1A1A1A", marginBottom: 8 }}>Message sent.</h2>
                  <p style={{ fontSize: 14, color: "#4A7515" }}>We'll reply to {form.email} within 24 hours on business days.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div>
                    <label htmlFor="contact-name" style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Name</label>
                    <input
                      type="text"
                      required
                      id="contact-name"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      style={{ width: "100%", padding: "12px 14px", border: "1px solid #E8E4D8", borderRadius: 10, fontSize: 14, color: "#1A1A1A", background: "#FFF", outline: "none", boxSizing: "border-box" }}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Email</label>
                    <input
                      type="email"
                      required
                      id="contact-email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      style={{ width: "100%", padding: "12px 14px", border: "1px solid #E8E4D8", borderRadius: 10, fontSize: 14, color: "#1A1A1A", background: "#FFF", outline: "none", boxSizing: "border-box" }}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Subject</label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      style={{ width: "100%", padding: "12px 14px", border: "1px solid #E8E4D8", borderRadius: 10, fontSize: 14, color: "#1A1A1A", background: "#FFF", outline: "none", boxSizing: "border-box" }}
                    >
                      <option value="">Select a subject</option>
                      <option value="question">Question about ClassUp</option>
                      <option value="feedback">Feedback</option>
                      <option value="bug">Bug report</option>
                      <option value="billing">Billing question</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Message</label>
                    <textarea
                      required
                      id="contact-message"
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      maxLength={1800}
                      style={{ width: "100%", padding: "12px 14px", border: "1px solid #E8E4D8", borderRadius: 10, fontSize: 14, color: "#1A1A1A", background: "#FFF", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                      placeholder="Your message..."
                    />
                  </div>
                  <button type="submit" disabled={sending} className="cu-btn-primary" style={{ alignSelf: "flex-start" }}>
                    {sending ? "Sending..." : "Send message →"}
                  </button>
                  {error && <p role="alert" style={{ fontSize: 14, color: "#A32D2D", margin: 0 }}>{error}</p>}
                </form>
              )}
            </div>
            <div>
              <div className="cu-card-large" style={{ padding: 24, marginBottom: 16 }}>
                <div className="cu-eyebrow mb-3">EMAIL</div>
                <a href="mailto:rahul@classup.com.au" style={{ fontSize: 16, fontWeight: 700, color: "#534AB7", textDecoration: "none" }}>rahul@classup.com.au</a>
                <p style={{ fontSize: 13, color: "#6B675C", marginTop: 4 }}>We reply within 24 hours on business days.</p>
              </div>
              <div className="cu-card-large" style={{ padding: 24, marginBottom: 16 }}>
                <div className="cu-eyebrow mb-3">COMPANY</div>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.6, margin: 0 }}>
                  DIVTAB Holdings Pty Ltd<br />
                  Melbourne, Victoria, Australia<br />
                  ABN 12 695 810 934
                </p>
              </div>
              <div className="cu-card-large" style={{ padding: 24 }}>
                <div className="cu-eyebrow mb-3">RESPONSE TIME</div>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.6, margin: 0 }}>
                  Monday to Friday: within 24 hours<br />
                  Saturday to Sunday: within 48 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 767px) { .contact-grid { grid-template-columns: 1fr !important; } }`}</style>
    </PageLayout>
  );
}


// ============================================================
// RESOURCES PAGE (lead magnet hub)
// ============================================================
export function Resources() {
  return (
    <PageLayout>
      <SEO
        title="Free NAPLAN resources for parents | ClassUp"
        description="Free plain-English NAPLAN guides for Australian families with a child preparing for Year 5 or Year 7."
        canonicalPath="/resources"
      />
      <section className="cu-section" style={{ paddingTop: 32 }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <div className="cu-eyebrow mb-4">FREE RESOURCES</div>
          <h1 className="cu-h1 mb-4">
            Free NAPLAN resources{" "}
            <em className="cu-italic-accent">for Australian families.</em>
          </h1>
          <p className="cu-body-large mb-8" style={{ maxWidth: 680 }}>
            Plain-English guides for Australian parents. Free to read, no email needed.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 48 }} className="resources-grid">
            {[
              {
                title: "How to prepare for NAPLAN, honestly",
                desc: "What helps, what doesn't, and a light plan before the March tests.",
                type: "Guide",
                color: "#EEEDFE",
                textColor: "#534AB7",
                href: "/how-to-prepare-for-naplan",
              },
              {
                title: "Free NAPLAN practice",
                desc: "The free official resources worth using, what to skip, and why more questions isn't the answer.",
                type: "Guide",
                color: "#EEEDFE",
                textColor: "#534AB7",
                href: "/blog/free-naplan-practice",
              },
              {
                title: "Year 5 numeracy",
                desc: "The six strands, where Year 5 children lose marks, and how to help at home.",
                type: "Year 5",
                color: "#EAF3DE",
                textColor: "#4A7515",
                href: "/naplan-year-5-numeracy",
              },
              {
                title: "Year 7 numeracy",
                desc: "Algebra, ratio and the section without a calculator: what's tested and what trips students up.",
                type: "Year 7",
                color: "#EAF3DE",
                textColor: "#4A7515",
                href: "/naplan-year-7-numeracy",
              },
              {
                title: "The NAPLAN spelling test",
                desc: "How the audio spelling works, why it locks, and how to get your child used to it.",
                type: "Spelling",
                color: "#FAEEDA",
                textColor: "#8A4B00",
                href: "/blog/naplan-spelling-test-audio-dictation",
              },
              {
                title: "NAPLAN 2027 dates",
                desc: "When the tests are, how long each one runs and when results arrive.",
                type: "Dates",
                color: "#FFFFFF",
                textColor: "#444",
                href: "/blog/naplan-2027-dates",
              },
            ].map((resource) => (
              <Link key={resource.title} href={resource.href} style={{ textDecoration: "none" }}>
                <div
                  style={{ background: resource.color, borderRadius: 16, padding: "24px 28px", height: "100%", cursor: "pointer", transition: "transform 0.15s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                >
                  <span style={{ background: resource.textColor, color: "#FFF", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 999, textTransform: "uppercase", marginBottom: 12, display: "inline-block" }}>{resource.type}</span>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 800, color: "#1A1A1A", marginBottom: 8, lineHeight: 1.3 }}>{resource.title}</h3>
                  <p style={{ fontSize: 13, color: resource.textColor, lineHeight: 1.6, margin: 0 }}>{resource.desc}</p>
                  <div style={{ fontSize: 13, fontWeight: 700, color: resource.textColor, marginTop: 12 }}>Read the guide →</div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div className="cu-eyebrow mb-4">THE BEST FREE RESOURCE</div>
            <h2 className="cu-h2 mb-4">The diagnostic. Free. 15 minutes a subject.</h2>
            <p style={{ fontSize: 15, color: "#444", marginBottom: 28 }}>
              The most useful thing we offer for free is the diagnostic. It identifies your child's specific gaps, better than any checklist.
            </p>
            <a href={DIAGNOSTIC_URL} className="cu-btn-primary" style={{ fontSize: 16, padding: "16px 36px" }}>
              {CTA_LABEL} →
            </a>
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 767px) { .resources-grid { grid-template-columns: 1fr !important; } }`}</style>
    </PageLayout>
  );
}
