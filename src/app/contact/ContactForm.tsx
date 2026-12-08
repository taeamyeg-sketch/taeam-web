"use client";

import { useState } from "react";
import { ArrowRight, CaretDown, CheckCircle, Phone } from "@phosphor-icons/react";
import { useBotGuard } from "@/components/BotGuard";
import { BACKEND_URL } from "@/lib/backend";
import { HELPLINE_DISPLAY, HELPLINE_HREF, SUPPORT_EMAIL } from "@/lib/contact";

/**
 * The taeam.ca contact form. Posts JSON to POST /api/inbound/form
 * (taeam_app/backend/routes/api/inbound.js), which checks the honeypot and
 * Turnstile, then opens a support ticket that pages a person.
 *
 * The honeypot is NOT short-circuited here (unlike the waitlist): the backend
 * answers a filled honeypot with {ok:true} and creates nothing, which is also
 * how the wiring is tested without opening a real ticket.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE = 5;
const MAX_MESSAGE = 5000;
const REQUEST_TIMEOUT_MS = 20000;

const TOPICS = [
  { value: "order", label: "My order" },
  { value: "account", label: "My account" },
  { value: "restaurant", label: "I'm a restaurant" },
  { value: "driver", label: "I'm a driver" },
  { value: "privacy", label: "Privacy request" },
  { value: "legal", label: "Legal" },
  { value: "other", label: "Something else" },
] as const;

type Topic = (typeof TOPICS)[number]["value"];

const ERRORS: Record<string, string> = {
  contact_required: "Add an email or a phone number so we can reply to you.",
  message_required: "Tell us a little more. A few words is enough.",
  message_too_long: "That message is over 5,000 characters. Please trim it a little.",
  bot_check_failed: "Our spam check didn't go through. Please try again.",
  rate_limited: "That's a lot of messages from this connection. Please wait a few minutes and try again.",
};
const GENERIC_ERROR = "We couldn't send that just now.";

const labelClass =
  "block text-[11px] font-black uppercase tracking-[0.14em] text-ink-mute";
const fieldClass =
  "mt-2 w-full rounded-xl border border-cream-line bg-white px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-ink-mute/70 focus:border-gold focus:ring-2 focus:ring-gold/30";

export function ContactForm() {
  const guard = useBotGuard("contact");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<Topic>("order");
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState<{ reference: string | null } | null>(null);

  const showOrder = topic === "order";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setError("");

    const em = email.trim();
    const ph = phone.trim();
    const msg = message.trim();
    if (!em && !ph) return setError(ERRORS.contact_required);
    if (em && !EMAIL_RE.test(em)) return setError("That email address doesn't look right.");
    if (ph && ph.replace(/\D/g, "").length < 7) return setError("That phone number doesn't look right.");
    if (msg.length < MIN_MESSAGE) return setError(ERRORS.message_required);
    if (msg.length > MAX_MESSAGE) return setError(ERRORS.message_too_long);

    setSending(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const proof = await guard.collect();
      const res = await fetch(`${BACKEND_URL}/api/inbound/form`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: name.trim(),
          email: em,
          phone: ph,
          topic,
          orderNumber: showOrder ? orderNumber.trim() : "",
          message: msg,
          website: proof.honeypot,
          turnstileToken: proof.turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.ok) {
        setSent({ reference: typeof data.reference === "string" ? data.reference : null });
        return;
      }
      const code = typeof data?.error === "string" ? data.error : res.status === 429 ? "rate_limited" : "";
      setError(ERRORS[code] ?? GENERIC_ERROR);
    } catch {
      setError(GENERIC_ERROR);
    } finally {
      clearTimeout(timer);
      setSending(false);
      // Turnstile tokens are single use.
      guard.reset();
    }
  }

  if (sent) {
    return (
      <div role="status" className="mt-8 rounded-xl border border-cream-line bg-white p-6 sm:p-8">
        <CheckCircle className="h-8 w-8 text-gold-deep" weight="bold" aria-hidden />
        <p className="mt-3 text-xl font-black uppercase tracking-tight text-ink">Got it.</p>
        <p className="mt-2 max-w-lg leading-relaxed text-ink-soft">
          {sent.reference ? (
            <>
              Your reference is <strong className="font-black text-ink">{sent.reference}</strong>.{" "}
            </>
          ) : null}
          A person will reply to the email or phone you gave.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-mute">
          Need us sooner? Call{" "}
          <a href={HELPLINE_HREF} className="font-bold text-ink underline decoration-ink/30 underline-offset-2">
            {HELPLINE_DISPLAY}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Name
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            maxLength={200}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="cf-topic" className={labelClass}>
            What&apos;s it about?
          </label>
          <div className="relative">
            <select
              id="cf-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as Topic)}
              className={`${fieldClass} appearance-none pr-11`}
            >
              {TOPICS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <CaretDown
              className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-ink-mute"
              weight="bold"
              aria-hidden
            />
          </div>
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby="cf-contact-hint"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="cf-phone" className={labelClass}>
            Phone <span className="font-semibold normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-describedby="cf-contact-hint"
            className={fieldClass}
          />
        </div>
      </div>
      <p id="cf-contact-hint" className="-mt-2 text-xs text-ink-mute">
        We need an email or a phone number to reply.
      </p>

      {showOrder && (
        <div>
          <label htmlFor="cf-order" className={labelClass}>
            Order number <span className="font-semibold normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="cf-order"
            type="text"
            autoComplete="off"
            maxLength={40}
            placeholder="For example A-1234"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className={`${fieldClass} sm:max-w-xs`}
          />
        </div>
      )}

      {topic === "privacy" && (
        <p className="text-sm leading-relaxed text-ink-mute">
          We answer privacy requests within 30 days, as the law requires. Use
          the email on your Taeam account if you have one, so we can find your
          data.
        </p>
      )}

      <div>
        <label htmlFor="cf-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="cf-message"
          rows={6}
          maxLength={MAX_MESSAGE}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${fieldClass} resize-y`}
        />
        {message.length > MAX_MESSAGE - 500 && (
          <p className="mt-1.5 text-right text-xs text-ink-mute">
            {message.length.toLocaleString()} / {MAX_MESSAGE.toLocaleString()}
          </p>
        )}
      </div>

      {guard.fields}

      {error && (
        <div role="alert" className="rounded-xl border border-red-deep/25 bg-white p-4">
          <p className="text-sm font-semibold text-red-deep">{error}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            You can always call us at{" "}
            <a href={HELPLINE_HREF} className="font-bold text-ink underline decoration-ink/30 underline-offset-2">
              {HELPLINE_DISPLAY}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-ink underline decoration-ink/30 underline-offset-2">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-noir px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-gold disabled:opacity-70"
        >
          {sending ? "Sending..." : "Send message"}
          {!sending && <ArrowRight className="h-4 w-4" weight="bold" aria-hidden />}
        </button>
        <a
          href={HELPLINE_HREF}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-mute transition-colors hover:text-gold-deep"
        >
          <Phone className="h-4 w-4" weight="bold" aria-hidden />
          Or call {HELPLINE_DISPLAY}
        </a>
      </div>
    </form>
  );
}
