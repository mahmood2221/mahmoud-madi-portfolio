import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
} from 'lucide-react';
import { AvailabilityStatus } from '../components/AvailabilityStatus';
import { MotionReveal } from '../components/MotionReveal';
import { SocialIcon } from '../components/SocialIcon';
import { profileData } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { trackEvent } from '../utils/analytics';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 60_000;

export function Contact() {
  const { lang, isRTL, t } = useLanguage();
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [lastSentAt, setLastSentAt] = useState<number>(0);

  const activeSocials = profileData.socials.filter((s) => Boolean(s.url));
  const ExternalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;
  const SubmitArrow = isRTL ? ArrowLeft : ArrowRight;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'loading') {
      return;
    }

    // Spam honeypot check
    if (honeypot.trim() !== '') {
      return;
    }

    // Cooldown check
    if (lastSentAt && Date.now() - lastSentAt < COOLDOWN_MS) {
      setStatus('error');
      setFeedback(t('contact.form.errors.cooldown'));
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus('error');
      setFeedback(t('contact.form.errors.nameRequired'));
      return;
    }

    if (!trimmedEmail) {
      setStatus('error');
      setFeedback(t('contact.form.errors.emailRequired'));
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setFeedback(t('contact.form.errors.emailInvalid'));
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus('error');
      setFeedback(t('contact.form.errors.messageRequired'));
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;

    if (!serviceId || !templateId || !publicKey || !recaptchaSiteKey) {
      setStatus('error');
      setFeedback(t('contact.form.errors.notConfigured'));
      return;
    }

    if (!captchaToken) {
      setStatus('error');
      setFeedback(t('contact.form.errors.captchaRequired'));
      return;
    }

    setStatus('loading');
    setFeedback('');

    const formattedTime = new Date().toLocaleString(isRTL ? 'ar-EG' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          time: formattedTime,
          title: `Portfolio Contact — ${trimmedName}`,
          'g-recaptcha-response': captchaToken,
        },
        { publicKey }
      );

      setStatus('success');
      setFeedback(t('contact.form.success'));
      setLastSentAt(Date.now());
      setName('');
      setEmail('');
      setMessage('');
      trackEvent('generate_lead', { method: 'emailjs' });
    } catch {
      setStatus('error');
      setFeedback(t('contact.form.errors.sendFailed'));
    } finally {
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    }
  };

  return (
    <section id="contact" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-24">
        <MotionReveal>
          {profileData.available && (
            <div className="mb-5">
              <AvailabilityStatus label={t('contact.badge')} variant="badge" />
            </div>
          )}

          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t('contact.heading')}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t('contact.subtitle')}
          </p>
        </MotionReveal>

        {/* Email Card */}
        <MotionReveal delay={0.05}>
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  {t('contact.emailLabel')}
                </p>
                <a
                  href={`mailto:${profileData.email}`}
                  className="mt-0.5 block truncate text-sm font-semibold text-[var(--text-primary)] hover:underline sm:text-base"
                >
                  {profileData.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={t('contact.copyAria')}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--text-secondary)]/50 active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                  <span className="text-[#16A34A] dark:text-[#4ADE80]">
                    {t('contact.copied')}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('contact.copy')}</span>
                </>
              )}
            </button>
          </div>
        </MotionReveal>

        {/* Social Cards */}
        {activeSocials.length > 0 && (
          <MotionReveal delay={0.08}>
            <div
              className={`mt-4 grid grid-cols-1 gap-4 ${
                activeSocials.length >= 2 ? 'sm:grid-cols-2' : ''
              }`}
            >
              {activeSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('social_click', { platform: social.id, location: 'contact' })
                  }
                  className="group flex items-center justify-between rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-5 transition-all duration-200 hover:border-[var(--text-secondary)]/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)]">
                      <SocialIcon id={social.id} className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {social.label}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {social.username}
                      </p>
                    </div>
                  </div>
                  <ExternalArrow
                    className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </MotionReveal>
        )}

        {/* Contact Form */}
        <MotionReveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 space-y-4 rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-7"
          >
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  {t('contact.form.nameLabel')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('contact.form.namePlaceholder')}
                  className="w-full rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#22C55E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  {t('contact.form.emailLabel')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('contact.form.emailPlaceholder')}
                  className="w-full rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#22C55E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                {t('contact.form.messageLabel')}
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('contact.form.messagePlaceholder')}
                className="w-full resize-y rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#22C55E] focus:outline-none"
              />
            </div>

            {import.meta.env.VITE_RECAPTCHA_SITE_KEY && (
              <div className="overflow-x-auto pt-1">
                <ReCAPTCHA
                  key={`${lang}-${theme}`}
                  ref={recaptchaRef}
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY as string}
                  theme={theme}
                  hl={lang}
                  onChange={(token) => {
                    setCaptchaToken(token);
                    if (status === 'error') {
                      setStatus('idle');
                      setFeedback('');
                    }
                  }}
                  onExpired={() => {
                    setCaptchaToken(null);
                    setStatus('error');
                    setFeedback(t('contact.form.errors.captchaExpired'));
                  }}
                  onErrored={() => {
                    setCaptchaToken(null);
                    setStatus('error');
                    setFeedback(t('contact.form.errors.captchaError'));
                  }}
                />
              </div>
            )}

            {feedback && (
              <div
                role="alert"
                className={`rounded-[12px] border px-4 py-3 text-xs font-medium ${
                  status === 'success'
                    ? 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#4ADE80]'
                    : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                }`}
              >
                {feedback}
              </div>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={status === 'loading' || !captchaToken}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#111111]"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t('contact.form.sending')}</span>
                  </>
                ) : (
                  <>
                    <span>{t('contact.form.submit')}</span>
                    <SubmitArrow className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </MotionReveal>
      </div>
    </section>
  );
}
