import { useState } from 'react';

const SUPPORT_EMAIL = 'ranadidarulislam@gmail.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    const subject = form.subject.trim() || 'CV Maker support request';
    const body = [
      `Name: ${form.name.trim()}`,
      `Reply email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="wrap contact-page">
      <section className="contact-hero">
        <span className="eyebrow">WE'RE HERE TO HELP</span>
        <h1>Let's talk.</h1>
        <p>Have a question, need help with your CV, or want to share feedback? Get in touch — we're available 24/7 for support.</p>
        <span className="support-status"><span aria-hidden="true" /> 24/7 Support Available</span>
      </section>

      <div className="contact-layout">
        <aside className="contact-details">
          <div className="contact-detail-card">
            <span className="contact-detail-icon" aria-hidden="true">✉</span>
            <span className="contact-detail-label">EMAIL SUPPORT</span>
            <a className="contact-email" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <p>Send us your questions anytime. Email support is available 24 hours a day, 7 days a week.</p>
          </div>
          <div className="contact-detail-card contact-person-card">
            <span className="contact-detail-label">CONTACT PERSON</span>
            <strong>Didarul Islam Rana</strong>
            <p>CV Maker support</p>
          </div>
          <p className="contact-privacy">Your message will be prepared in your email app. This website does not store contact form submissions.</p>
        </aside>

        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <div className="contact-form-heading">
            <span className="eyebrow">SEND A MESSAGE</span>
            <h2 id="contact-form-title">How can we help?</h2>
            <p>Fill in the details below and your email app will open with the message ready to send.</p>
          </div>
          <form onSubmit={submit}>
            <div className="contact-form-row">
              <label className="contact-field">Your name
                <input name="name" value={form.name} onChange={update} placeholder="Enter your name" required />
              </label>
              <label className="contact-field">Your email
                <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required />
              </label>
            </div>
            <label className="contact-field">Subject
              <input name="subject" value={form.subject} onChange={update} placeholder="What do you need help with?" />
            </label>
            <label className="contact-field">Message
              <textarea name="message" value={form.message} onChange={update} placeholder="Write your message here..." rows={6} required />
            </label>
            <button className="btn btn-primary contact-submit" type="submit">Prepare email <span aria-hidden="true">↗</span></button>
          </form>
        </section>
      </div>
    </div>
  );
}
