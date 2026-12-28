import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent'; message: string }
  | { kind: 'activation'; message: string; backup: FormValues }
  | { kind: 'error'; message: string; showFallback?: boolean };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = 'Please enter your name.';
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) next.subject = 'Please add a short subject.';
    if (data.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const buildMailto = (data: FormValues) => {
    const body = `Hi Laxmi,\n\n${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      data.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({
        kind: 'error',
        message: 'Please fix the highlighted fields before sending.',
        showFallback: false,
      });
      return;
    }

    setSubmitState({ kind: 'sending' });

    const submitViaBrowserRelay = async (recipientEmail: string) => {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 8000);
      try {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: values.name.trim(),
              email: values.email.trim(),
              _replyto: values.email.trim(),
              _subject: `[Portfolio] ${values.subject.trim()}`,
              subject: values.subject.trim(),
              message: values.message.trim(),
              _template: 'table',
              _captcha: 'false',
            }),
            signal: controller.signal,
          }
        );

        const raw = (await res.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };
        const msg = typeof raw.message === 'string' ? raw.message : '';
        const isSuccess = raw.success === true || raw.success === 'true';

        if (res.ok && isSuccess) {
          setSubmitState({
            kind: 'sent',
            message: 'Your message has been sent! Laxmi will get back to you via email.',
          });
          setValues(INITIAL_VALUES);
          return;
        }

        if (/activat|verify|confirm your email|check your email/i.test(msg)) {
          setSubmitState({
            kind: 'activation',
            message:
              'A one-time activation link was sent to Laxmi’s inbox to turn on instant delivery.',
            backup: { ...values },
          });
          setValues(INITIAL_VALUES);
          return;
        }

        setSubmitState({
          kind: 'error',
          message:
            'Automatic email delivery could not complete right now. Please send directly using your email app or copy the draft below.',
          showFallback: true,
        });
      } catch {
        setSubmitState({
          kind: 'error',
          message:
            'Automatic email delivery timed out or was blocked by your network. You can send directly using your email app or copy the draft below.',
          showFallback: true,
        });
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    try {
      // Check whether a server-side email secret (Resend/Formspree) is configured
      const statusRes = await fetch('/api/contact/status', {
        signal: AbortSignal.timeout(4000),
      }).catch(() => null);

      const statusData = statusRes?.ok
        ? ((await statusRes.json().catch(() => ({}))) as {
            mode?: 'server' | 'browser';
            recipient?: string;
          })
        : null;

      if (statusData?.mode === 'browser') {
        await submitViaBrowserRelay(statusData.recipient || PROFILE.email);
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(12000),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: 'server' | 'browser';
        recipient?: string;
        status?: 'sent' | 'activation_sent';
        message?: string;
        error?: string;
        fallbackMailto?: boolean;
      };

      if (data.mode === 'browser') {
        await submitViaBrowserRelay(data.recipient || PROFILE.email);
        return;
      }

      if (response.ok && data.ok) {
        if (data.status === 'activation_sent') {
          setSubmitState({
            kind: 'activation',
            message:
              data.message ||
              'A one-time activation link was sent to Laxmi’s inbox to turn on instant delivery.',
            backup: { ...values },
          });
          setValues(INITIAL_VALUES);
          return;
        }

        setSubmitState({
          kind: 'sent',
          message:
            data.message ||
            'Your message has been sent! Laxmi will get back to you via email.',
        });
        setValues(INITIAL_VALUES);
        return;
      }

      setSubmitState({
        kind: 'error',
        message:
          data.error ||
          'We could not deliver your message right now. Please try again or use your email app below.',
        showFallback: Boolean(data.fallbackMailto ?? response.status >= 500),
      });
    } catch {
      setSubmitState({
        kind: 'error',
        message:
          'Unable to reach the server right now. Please try again or send directly using your email app below.',
        showFallback: true,
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async (source: FormValues) => {
    const draft = `To: ${PROFILE.email}\nSubject: ${source.subject.trim()}\nFrom: ${source.name.trim()} <${source.email.trim()}>\n\n${source.message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.kind === 'error' || submitState.kind === 'sent') {
      setSubmitState({ kind: 'idle' });
    }
  };

  const isSending = submitState.kind === 'sending';

  return (
    <section id="contact" className="relative border-t border-white/[0.06] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              07 · Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Let&apos;s Create Something Meaningful.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-zinc-300">
              I&apos;m always interested in exploring new opportunities, collaborating on exciting projects and connecting with people who share a passion for technology.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-6">
              {/* Email row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-zinc-200 transition-colors hover:text-violet-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                  <span className="truncate text-sm font-medium">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* LinkedIn row */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-zinc-200 transition-colors hover:border-violet-400/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <FaLinkedinIn className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              </a>

              {/* GitHub row */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-zinc-200 transition-colors hover:border-violet-400/40 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <FaGithub className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                  <span className="text-sm font-medium">GitHub · {PROFILE.githubUsername}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Server-backed contact form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden honeypot field against automated spam */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={values.website}
                onChange={(e) => updateField('website', e.target.value)}
                className="hidden"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-wide text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    disabled={isSending}
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                    className={`mt-2 w-full rounded-lg border bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none disabled:opacity-60 ${
                      errors.name ? 'border-rose-400/70' : 'border-white/12'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-wide text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    disabled={isSending}
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-2 w-full rounded-lg border bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none disabled:opacity-60 ${
                      errors.email ? 'border-rose-400/70' : 'border-white/12'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium tracking-wide text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  disabled={isSending}
                  value={values.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="Project collaboration, opportunity, or say hello"
                  className={`mt-2 w-full rounded-lg border bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none disabled:opacity-60 ${
                    errors.subject ? 'border-rose-400/70' : 'border-white/12'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-wide text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  disabled={isSending}
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell me a bit about what you're building or how we can collaborate..."
                  className={`mt-2 w-full resize-y rounded-lg border bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-400 focus:outline-none disabled:opacity-60 ${
                    errors.message ? 'border-rose-400/70' : 'border-white/12'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              {submitState.kind === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-emerald-100">
                      Message sent
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-emerald-100/80">
                      {submitState.message}
                    </p>
                  </div>
                </div>
              )}

              {submitState.kind === 'activation' && (
                <div
                  role="status"
                  className="rounded-xl border border-violet-400/35 bg-violet-500/10 p-4"
                >
                  <p className="text-sm font-medium text-violet-100">
                    One-time inbox confirmation sent
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    {submitState.message}
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailto(submitState.backup)}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-violet-500"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Backup via Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyDraft(submitState.backup)}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] cursor-pointer"
                    >
                      {copiedDraft ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedDraft ? 'Draft Copied' : 'Copy Draft'}</span>
                    </button>
                  </div>
                </div>
              )}

              {submitState.kind === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-rose-200">
                      {submitState.message}
                    </p>
                  </div>
                  {submitState.showFallback && (
                    <div className="mt-3.5 flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailto(values)}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/15"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyDraft(values)}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] cursor-pointer"
                      >
                        {copiedDraft ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedDraft ? 'Draft Copied' : 'Copy Draft'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs text-zinc-500">
                  Messages are delivered directly to {PROFILE.email}.
                </p>
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
