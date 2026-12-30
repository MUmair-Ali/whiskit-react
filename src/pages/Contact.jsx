import { memo, useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import footerContent from '../api/footer.json';
import { editorialCraftImage } from '../services/editorialAssets';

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
    <div className="pt-[72px] min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <section className="py-16 md:py-24">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left editorial intro + direct details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)]">
                Contact WhiskIt
              </p>
              <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2.4rem,4.5vw,3.75rem)]">
                Say hello or suggest a recipe.
              </h1>
              <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-muted)] max-w-[42ch]">
                Have a family dish you would love to see featured, feedback on a recipe, or a collaboration inquiry? Send us a note.
              </p>
            </div>

            <div className="overflow-hidden rounded-[6px] aspect-[16/10] bg-[var(--surface)]">
              <img
                src={editorialCraftImage}
                alt="WhiskIt kitchen workbench"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <dl className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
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

          {/* Right validated form */}
          <div className="lg:col-span-7 lg:pl-10">
            {submitted ? (
              <div className="p-10 md:p-14 rounded-[6px] bg-[var(--surface)] border border-[var(--hairline)] space-y-6">
                <FiCheckCircle className="w-10 h-10 text-[var(--sage)]" aria-hidden="true" />
                <h2 className="font-display text-[2rem] font-medium tracking-[-0.02em]">
                  Message received, {formData.name.trim()}.
                </h2>
                <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-muted)] max-w-[48ch]">
                  Thank you for writing to WhiskIt. We will reply to{' '}
                  <span className="font-medium text-[var(--ink)]">{formData.email.trim()}</span>{' '}
                  shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="editorial-btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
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
                    className={`w-full h-12 px-4 rounded-[6px] bg-[var(--surface-elevated)] border text-[1rem] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[var(--hairline-strong)] focus:border-[var(--saffron-deep)]'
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
                    className={`w-full h-12 px-4 rounded-[6px] bg-[var(--surface-elevated)] border text-[1rem] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[var(--hairline-strong)] focus:border-[var(--saffron-deep)]'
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
                    className={`w-full p-4 rounded-[6px] bg-[var(--surface-elevated)] border text-[1rem] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[var(--hairline-strong)] focus:border-[var(--saffron-deep)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[0.875rem] text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button type="submit" className="editorial-btn-primary">
                    <FiSend className="w-4 h-4" aria-hidden="true" />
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
