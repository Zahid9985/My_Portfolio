import React, { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, email, subject, message } = form;
    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields');
      return;
    }
    if (!isValidEmail(email)) {
      alert('Please enter a valid email address');
      return;
    }
    setLoading(true);
    const encodedBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('mondalz493@gmail.com')}&su=${encodeURIComponent('Portfolio Contact: ' + subject)}&body=${encodedBody}`;
    const win = window.open(gmailUrl, '_blank');
    if (!win) {
      // fallback
      const mailto = `mailto:mondalz493@gmail.com?subject=${encodeURIComponent('Portfolio Contact: ' + subject)}&body=${encodedBody}`;
      window.location.href = mailto;
    }
    setTimeout(() => {
      alert("Thank you for your message! Your email client should open.");
      setForm({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 1000);
  }

  return (
    <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
      <div className="form-control">
        <input name="name" value={form.name} onChange={handleChange} required placeholder=" " />
        <label><span style={{transitionDelay:'0ms'}}>Y</span>...Name</label>
      </div>
      <div className="form-control">
        <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder=" " />
        <label>Email</label>
      </div>
      <div className="form-control">
        <input name="subject" value={form.subject} onChange={handleChange} required placeholder=" " />
        <label>Subject</label>
      </div>
      <div className="form-control">
        <textarea name="message" value={form.message} onChange={handleChange} required placeholder=" " />
        <label>Message</label>
      </div>
      <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</button>
    </form>
  );
}