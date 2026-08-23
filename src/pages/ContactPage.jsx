import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            We're Here to Help
          </span>
          <h1 className="page-header-title">CONTACT US</h1>
          <p className="page-header-subtitle">
            Get in touch with our team for general inquiries, press relations, or helpline assistance.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem' }}>
            {/* Contact Details Side */}
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Get in Touch</h2>
              <p style={{ color: 'var(--slate-500)', fontSize: '1rem', marginBottom: '2rem' }}>
                Our central administrative office and field support teams respond to inquiries Monday through Saturday.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(13,148,136,0.1)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 800 }}>Central Secretariat Address</h4>
                    <div style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>124 Foundation Enclave, Community Hub, Sector 4</div>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(245,158,11,0.15)', color: 'var(--gold-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 800 }}>Helpline & Phone</h4>
                    <div style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>+91 98765 43210 (Toll Free)</div>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', color: 'var(--primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 800 }}>Email Inquiries</h4>
                    <div style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>info@lookforward.in</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Side */}
            <div className="glass-card" style={{ padding: '2.5rem', background: 'var(--light-100)' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Send Us a Message</h3>

              {submitted ? (
                <div style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--primary-700)', padding: '1.25rem', borderRadius: 'var(--radius-md)', textAlign: 'center', fontWeight: 700 }}>
                  <CheckCircle2 size={32} style={{ margin: '0 auto 0.5rem auto' }} />
                  Thank you! Your message has been sent successfully.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Your Name</label>
                    <input type="text" placeholder="Full Name" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Email Address</label>
                    <input type="email" placeholder="name@domain.com" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Subject</label>
                    <input type="text" placeholder="Inquiry topic..." required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Message</label>
                    <textarea rows={4} placeholder="How can we assist you?" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }}></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
