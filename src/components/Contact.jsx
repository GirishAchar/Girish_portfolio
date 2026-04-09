import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';

// 🔥 Your EmailJS config
const EMAILJS_SERVICE_ID  = 'service_uifpi4u';
const EMAILJS_TEMPLATE_ID = 'template_3llhu8g';
const EMAILJS_PUBLIC_KEY  = 'lLMFKXoLQpAOaFArL';

const CONTACT_INFO = [
  { icon: '✉', label: 'girishachar2k4@gmail.com', href: 'mailto:girishachar2k4@gmail.com' },
  { icon: '☏', label: '+91 6363693403', href: 'tel:+916363693403' },
  { icon: '⊞', label: 'LinkedIn', href: 'https://www.linkedin.com/in/girishkumarkm/' },
  { icon: '◎', label: 'GitHub', href: 'https://github.com/GirishAchar' },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState(null);
  const formRef = useRef();

  // 🔥 Reset form on refresh
  useEffect(() => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setStatus(null);
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      setStatus('success');

      // 🔥 Clear form after send
      setForm({ name: '', email: '', subject: '', message: '' });

      // 🔥 Auto reset message
      setTimeout(() => {
        setStatus(null);
      }, 3000);

    } catch (err) {
      console.error(err);
      setStatus('error');

      setTimeout(() => {
        setStatus(null);
      }, 3000);
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="container">

        <p className="section-label reveal">06 — Contact</p>
        <h2 className="section-title reveal">Let's Connect</h2>
        <p className="section-subtitle reveal">
          Have a project or just want to say hello? My inbox is always open.
        </p>

        <div className="contact-grid">

          {/* LEFT SIDE */}
          <div className="contact-info reveal">
            <h3 className="contact-info-title">Get in touch</h3>

            <div className="contact-details">
              {CONTACT_INFO.map((item) => (
                <a
                  key={item.label}
                  className="contact-detail-item"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-detail-icon">{item.icon}</span>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="reveal reveal-delay-2">
            <form
              className="contact-form"
              ref={formRef}
              onSubmit={handleSubmit}
              autoComplete="off"
            >

              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="off"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="john@email.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="off"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  name="subject"
                  placeholder="Project collaboration..."
                  value={form.subject}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your idea..."
                  value={form.message}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </div>

              <button
                className="btn btn-primary"
                type="submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className="form-status success">
                  ✓ Message sent successfully!
                </p>
              )}

              {status === 'error' && (
                <p className="form-status error">
                  ✗ Failed to send. Try again.
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}