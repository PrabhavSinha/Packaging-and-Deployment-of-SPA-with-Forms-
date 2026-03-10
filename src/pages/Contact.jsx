import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { contactSchema } from '../utils/validation';
import FormField from '../components/FormField';

const INIT = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const { user } = useAuth();
  const [sent, setSent] = useState(false);
  const form = useForm({ ...INIT, name: user?.name || '', email: user?.email || '' }, contactSchema);

  if (sent) return (
    <div className="page page-anim">
      <div className="success-spread">
        <div className="success-mark">✓</div>
        <h2 className="success-title">Message received.</h2>
        <p>Thank you, <strong>{form.values.name}</strong>. We'll reply to <strong>{form.values.email}</strong> shortly.</p>
        <button className="btn-fill" onClick={() => { form.reset(); setSent(false); }}>Send another</button>
      </div>
    </div>
  );

  const errCount = Object.values(form.errors).filter(Boolean).length;

  return (
    <div className="page page-anim">
      <div className="page-masthead">
        <div>
          <p className="eyebrow">Protected Route · /contact</p>
          <h1 className="page-title">Get in Touch</h1>
        </div>
      </div>

      <div className="contact-layout">
        <div className="contact-form-wrap">
          {form.submitted && errCount > 0 && (
            <div className="error-surface">
              <strong>{errCount} field{errCount > 1 ? 's' : ''} need attention</strong>
              <p>Please correct the highlighted fields below before submitting.</p>
            </div>
          )}
          <form onSubmit={form.handleSubmit(() => setSent(true))} noValidate>
            <FormField label="Full Name"      name="name"    required value={form.values.name}    onChange={form.handleChange} onBlur={form.handleBlur} error={form.getFieldError('name')}    placeholder="Jane Smith" />
            <FormField label="Email Address"  name="email"   required type="email" value={form.values.email}   onChange={form.handleChange} onBlur={form.handleBlur} error={form.getFieldError('email')}   placeholder="jane@example.com" />
            <FormField label="Subject"        name="subject" required value={form.values.subject} onChange={form.handleChange} onBlur={form.handleBlur} error={form.getFieldError('subject')} placeholder="Your subject" />
            <FormField label="Message"        name="message" required type="textarea" value={form.values.message} onChange={form.handleChange} onBlur={form.handleBlur} error={form.getFieldError('message')} hint={`${form.values.message.length} / 1000`} placeholder="Write your message (min 20 chars)…" />
            <div className="form-actions">
              <button type="submit" className="btn-fill">Send Message</button>
              <button type="button" className="btn-outline" onClick={form.reset}>Reset</button>
            </div>
          </form>
        </div>

        <aside className="contact-aside">
          <h3 className="aside-title">Validation Rules</h3>
          <ul className="aside-list">
            <li><strong>Name</strong> — required, 2–60 chars</li>
            <li><strong>Email</strong> — required, valid format</li>
            <li><strong>Subject</strong> — required, 4–80 chars</li>
            <li><strong>Message</strong> — required, 20–1000 chars</li>
          </ul>
          <div className="aside-note">
            <p className="aside-note-label">Live State</p>
            <pre>{JSON.stringify(form.values, null, 2)}</pre>
          </div>
        </aside>
      </div>
    </div>
  );
}
