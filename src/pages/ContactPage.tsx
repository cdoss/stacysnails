import { useState } from 'react';
import { SocialIcons } from '../components/SocialIcons';
import { SALON_HOURS } from '../data/salonConfig';
import { validateContactForm } from '../utils/salonLogic';
import type { ContactValidationErrors } from '../utils/salonLogic';

export function ContactPage() {
  const todayDayIndex = new Date().getDay();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const isMessagingDisabled = true;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isMessagingDisabled) {
      return;
    }
    const validationErrors = validateContactForm({ name, email, phone, message });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedName(name.trim());
    setErrors({});
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="pb-16">
      <section className="border-b border-[#E3DFEC] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#6B4C9A]">
            Visit or Reach Out
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1A1822] sm:text-5xl">
            Contact &amp; Hours
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#565263]">
            We love meeting new faces and welcoming back our regulars. Check our daily schedule below, follow us on social media, or send a note with any nail art or waxing questions.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Detailed Weekly Hours & Social Media Icons */}
          <div className="space-y-6 lg:col-span-5">
            <section
              aria-labelledby="weekly-hours-heading"
              className="rounded-xl border border-[#E3DFEC] bg-white p-6"
            >
              <h2
                id="weekly-hours-heading"
                className="font-display text-2xl font-semibold text-[#1A1822]"
              >
                Business Hours
              </h2>
              <p className="mt-1 text-xs text-[#565263]">
                Walk-ins are always welcome Monday through Saturday. Closed Sundays.
              </p>

              <dl className="mt-4 divide-y divide-[#E3DFEC] text-sm">
                {SALON_HOURS.map((entry) => {
                  const isToday = entry.dayIndex === todayDayIndex;
                  return (
                    <div
                      key={entry.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday
                          ? 'font-semibold text-[#6B4C9A]'
                          : entry.isClosed
                            ? 'text-[#565263]'
                            : 'text-[#1A1822]'
                      }`}
                    >
                      <dt>
                        {entry.day}
                        {isToday ? ' (Today)' : ''}
                      </dt>
                      <dd className="tabular-nums">{entry.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            {/* Social Media Icon Links */}
            <section
              aria-labelledby="social-links-heading"
              className="rounded-xl border border-[#E3DFEC] bg-white p-6"
            >
              <h2
                id="social-links-heading"
                className="font-display text-2xl font-semibold text-[#1A1822]"
              >
                Follow &amp; Review
              </h2>
              <p className="mt-1 text-xs text-[#565263]">
                Connect with us on Facebook, Instagram, Yelp, or Google.
              </p>
              <div className="mt-4">
                <SocialIcons size="md" />
              </div>
            </section>
          </div>

          {/* Right Column: Accessible Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <section
              aria-labelledby="contact-form-heading"
              className="rounded-xl border border-[#E3DFEC] bg-white p-6 sm:p-8"
            >
              <h2
                id="contact-form-heading"
                className="font-display text-3xl font-semibold text-[#1A1822]"
              >
                Send Us a Message
              </h2>
              <p className="mt-1.5 text-sm text-[#565263]">
                Questions about group visits, waxing services, custom nail art quotes, or gift certificates? Leave us a note below.
              </p>

              {submittedName && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-lg border border-[#6B4C9A]/35 bg-[#F4F0FA] p-4 text-sm text-[#1A1822]"
                >
                  <p className="font-semibold text-[#6B4C9A]">Message Sent</p>
                  <p className="mt-1">
                    Thank you, {submittedName}. We received your message and will respond during salon hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#1A1822]"
                  >
                    Your Name <span className="text-[#6B4C9A]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Alex Rivera"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-3.5 text-sm text-[#1A1822] focus:border-[#6B4C9A] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1 text-xs font-medium text-[#9F1239]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#1A1822]"
                    >
                      Email Address <span className="text-[#6B4C9A]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-3.5 text-sm text-[#1A1822] focus:border-[#6B4C9A] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#9F1239]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#1A1822]"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(781) 555-0192"
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-3.5 text-sm text-[#1A1822] focus:border-[#6B4C9A] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#1A1822]"
                  >
                    Message <span className="text-[#6B4C9A]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="How can we help with your upcoming visit?"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 w-full rounded-md border border-[#E3DFEC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1A1822] focus:border-[#6B4C9A] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1 text-xs font-medium text-[#9F1239]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                  <button
                    type="submit"
                    disabled={isMessagingDisabled}
                    aria-describedby="contact-submit-note"
                    className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-md bg-[#6B4C9A] px-6 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#543A7D] disabled:cursor-not-allowed disabled:bg-[#E3DFEC] disabled:text-[#565263] disabled:hover:bg-[#E3DFEC]"
                  >
                    Send Message
                  </button>
                  <p id="contact-submit-note" className="text-xs text-[#565263]">
                    Online messaging is currently unavailable—please call us during salon hours.
                  </p>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
