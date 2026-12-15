import { useState, type FormEvent } from 'react';
import { contactFormEndpoint, profile } from '../../data/portfolio';
import { Button } from '../ui/Button';

type Status = 'idle' | 'sending' | 'success' | 'error';
type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(f.email.trim())) errors.email = 'Please enter a valid email address.';
  if (f.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

const inputClass =
  'mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-zinc-900 placeholder:text-zinc-400 shadow-sm ' +
  'focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/30 ' +
  'dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500';

export function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // No endpoint configured: hand the message to the visitor's email app.
    if (!contactFormEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name}`);
      const body = encodeURIComponent(`${fields.message}\n\n${fields.name}\n${fields.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus('success');
      setFields({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  const fieldBorder = (key: keyof Fields) =>
    errors[key] ? 'border-red-500 dark:border-red-500' : 'border-zinc-300 dark:border-zinc-700';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={fields.name}
          onChange={update('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={`${inputClass} ${fieldBorder('name')}`}
          placeholder="Jane Doe"
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={fields.email}
          onChange={update('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={`${inputClass} ${fieldBorder('email')}`}
          placeholder="jane@example.com"
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={fields.message}
          onChange={update('message')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${inputClass} ${fieldBorder('message')} resize-y`}
          placeholder="Tell me about your project or role…"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </Button>

      <p role="status" aria-live="polite" className="text-sm">
        {status === 'success' && (
          <span className="text-emerald-600 dark:text-emerald-400">
            {contactFormEndpoint
              ? 'Thanks! Your message has been sent. I’ll get back to you soon.'
              : 'Your email app should now be open with the message ready to send.'}
          </span>
        )}
        {status === 'error' && (
          <span className="text-red-600 dark:text-red-400">
            Something went wrong. Please email me directly at {profile.email}.
          </span>
        )}
      </p>
    </form>
  );
}
