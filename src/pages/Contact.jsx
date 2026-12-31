import { memo, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import footerContent from '../api/footer.json';
import { cookbookCoverImage } from '../services/editorialAssets';

const Contact = memo(() => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) nextErrors.message = 'Please write a short message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] paper-grain text-[var(--ink)]">
      <section className="py-16 md:py-24">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <p className="text-[0.875rem] font-semibold text-[var(--accent)]">
                Contact Whiskit!
              </p>
              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.04] text-[clamp(2.4rem,4.6vw,3.9rem)]">
                Say hello or share a recipe idea.
              </h1>
              <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)] max-w-[42ch]">
                Have a family dish you would love to see featured, feedback on a recipe, or a collaboration note? Write to us below.
              </p>
            </div>

            <div className="overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--surface)] border border-[var(--border)]">
              <img
                src={cookbookCoverImage}
                alt="Mortar and pestle with rosemary, olive branches, star anise, dried chilies, and flaky sea salt"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {footerContent.map((entry) => (
                <div
                  key={entry.title}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-[0.875rem] text-[var(--ink-muted)]">{entry.title}</dt>
                  <dd className="text-[0.95rem] font-medium text-[var(--ink)] tabular-nums">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            {submitted ? (
              <div className="p-10 md:p-14 rounded-[3px] bg-[var(--surface)] border border-[var(--border)] space-y-6">
                <CheckCircle2 className="w-10 h-10 text-[var(--olive-deep)]" aria-hidden="true" />
                <h2 className="font-display text-[2rem] font-medium tracking-[-0.02em]">
                  Message received, {formData.name.trim()}.
                </h2>
                <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)] max-w-[48ch]">
                  Thank you for writing to Whiskit!. We will respond to{' '}
                  <span className="font-medium text-[var(--ink)]">{formData.email.trim()}</span>{' '}
                  shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7 bg-[var(--surface-pure)] border border-[var(--border)] rounded-[3px] p-8 md:p-12"
              >
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="text-[0.9375rem] font-medium text-[var(--ink)] block"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    className={`w-full h-12 px-4 rounded-[3px] bg-[var(--bg)] border text-[1rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[0.875rem] text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="text-[0.9375rem] font-medium text-[var(--ink)] block"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className={`w-full h-12 px-4 rounded-[3px] bg-[var(--bg)] border text-[1rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[0.875rem] text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[0.9375rem] font-medium text-[var(--ink)] block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us about a recipe, idea, or question…"
                    className={`w-full p-4 rounded-[3px] bg-[var(--bg)] border text-[1rem] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[0.875rem] text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button type="submit" className="btn-primary">
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
});

export default Contact;
