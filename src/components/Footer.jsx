import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, ShieldCheck, Send } from 'lucide-react';

export default function Footer({ onOpenDonate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand & Dignity Philosophy */}
          <div>
            <div className="logo-brand" style={{ marginBottom: '1.25rem' }}>
              <img
                src="/logo.png"
                alt="Look Forward Foundation Logo"
                style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div className="logo-text-title" style={{ color: '#ffffff' }}>Look Forward</div>
                <div className="logo-text-sub">Foundation</div>
              </div>
            </div>
            <p style={{ fontSize: '0.925rem', color: 'var(--slate-400)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              Restoring human dignity through sustainable education, preventive healthcare, and community empowerment. Registered non-governmental organization working across remote and underserved regions.
            </p>
            <div className="tax-badge-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-400)', fontWeight: '700', fontSize: '0.85rem' }}>
                <ShieldCheck size={18} /> 80G Tax Exemption Certified
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--slate-400)', marginTop: '0.3rem' }}>
                All donations made to Look Forward Foundation are 50% tax exempt under Section 80G of the Income Tax Act.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/live-media">Live Media Wall</Link></li>
              <li><Link to="/about">About Us & Dignity Deed</Link></li>
              <li><Link to="/focus">Our Core Focus</Link></li>
              <li><Link to="/programs">Our Programs</Link></li>
              <li><Link to="/stories">Stories from Field</Link></li>
              <li><Link to="/events">Events & Drives</Link></li>
            </ul>
          </div>

          {/* Column 3: Get Involved */}
          <div>
            <h4 className="footer-col-title">Get Involved</h4>
            <ul className="footer-links">
              <li><Link to="/get-involved?tab=collaborate">Collaborate with Us</Link></li>
              <li><Link to="/get-involved?tab=volunteer">Volunteer with Us</Link></li>
              <li><Link to="/get-involved?tab=vacancies">Current Vacancies</Link></li>
              <li><Link to="/useful-links">Audit Reports & Policy</Link></li>
              <li><Link to="/contact">Contact & Help Center</Link></li>
              <li><button onClick={onOpenDonate} style={{ color: 'var(--gold-400)', fontWeight: 700, marginTop: '0.5rem' }}>Make a Donation →</button></li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Contact */}
          <div>
            <h4 className="footer-col-title">Newsletter & Updates</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-400)', marginBottom: '1rem' }}>
              Subscribe to get monthly field updates and social impact reports directly in your inbox.
            </p>
            {subscribed ? (
              <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
                ✓ Thank you for subscribing to our cause!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    padding: '0.6rem 0.9rem',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'rgba(255,255,255,0.08)',
                    color: '#ffffff',
                    fontSize: '0.85rem',
                    flex: 1,
                    outline: 'none'
                  }}
                />
                <button type="submit" className="btn btn-gold btn-sm" style={{ padding: '0.6rem 1rem' }}>
                  <Send size={14} />
                </button>
              </form>
            )}

            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="var(--teal-600)" /> 124 Foundation Enclave, Community Hub
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="var(--teal-600)" /> +91 98765 43210 (Toll Free Helpline)
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} Look Forward Foundation. All Rights Reserved. Preserving Dignity across Communities.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/useful-links">Privacy Policy</Link>
            <Link to="/useful-links">Terms of Service</Link>
            <Link to="/useful-links">80G Certificate</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
