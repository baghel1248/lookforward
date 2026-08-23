import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, ChevronDown, Menu, X, Mail, Phone, Globe, ShieldCheck } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, TwitterIcon, LinkedinIcon, FacebookIcon } from './SocialIcons';

export default function Navbar({ onOpenDonate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Bar with Helpline & Social Quick Links */}
      <div className="topbar">
        <div className="container topbar-content">
          <div className="topbar-info">
            <a href="mailto:info@lookforward.in" className="topbar-item">
              <Mail size={14} /> info@lookforward.in
            </a>
            <a href="tel:+919876543210" className="topbar-item">
              <Phone size={14} /> +91 98765 43210
            </a>
            <div className="topbar-item" style={{ color: 'var(--gold-400)' }}>
              <ShieldCheck size={14} /> 80G Tax Exempt Certified
            </div>
          </div>
          <div className="topbar-socials">
            <span style={{ fontSize: '0.8rem', color: 'var(--slate-400)', marginRight: '0.4rem' }}>Follow Us:</span>
            <a href="https://www.instagram.com/lookforwardfoundation_" target="_blank" rel="noreferrer" className="topbar-social-icon" title="Instagram (@lookforwardfoundation_)">
              <InstagramIcon size={14} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="topbar-social-icon" title="YouTube">
              <YoutubeIcon size={14} />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="topbar-social-icon" title="Twitter/X">
              <TwitterIcon size={14} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="topbar-social-icon" title="LinkedIn">
              <LinkedinIcon size={14} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="topbar-social-icon" title="Facebook">
              <FacebookIcon size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header & Navigation */}
      <nav className="navbar">
        <div className="container navbar-container">
          {/* Logo Brand */}
          <Link to="/" className="logo-brand" onClick={() => setMobileOpen(false)}>
            <img
              src="/logo.png"
              alt="Look Forward Foundation Logo"
              style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
              <div className="logo-text-title">Look Forward</div>
              <div className="logo-text-sub">Foundation</div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="nav-links">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
            </li>

            {/* About Us Dropdown */}
            <li className="nav-item">
              <Link to="/about" className={`nav-link ${location.pathname.startsWith('/about') ? 'active' : ''}`}>
                About Us <ChevronDown size={14} />
              </Link>
              <div className="dropdown-menu">
                <Link to="/about?tab=mission" className="dropdown-link">Our Mission & Vision</Link>
                <Link to="/about?tab=belief" className="dropdown-link">Our Belief – Dignity</Link>
                <Link to="/about?tab=approach" className="dropdown-link">Our Approach – Dignity</Link>
                <Link to="/about?tab=team" className="dropdown-link">Our Team</Link>
                <Link to="/about?tab=partners" className="dropdown-link">Our Esteemed Partners</Link>
                <Link to="/about?tab=mentors" className="dropdown-link">Mentors Available</Link>
              </div>
            </li>

            <li className="nav-item">
              <Link to="/focus" className={`nav-link ${isActive('/focus') ? 'active' : ''}`}>Our Focus</Link>
            </li>

            <li className="nav-item">
              <Link to="/programs" className={`nav-link ${isActive('/programs') ? 'active' : ''}`}>Our Programs</Link>
            </li>

            {/* Stories Dropdown */}
            <li className="nav-item">
              <Link to="/stories" className={`nav-link ${location.pathname.startsWith('/stories') ? 'active' : ''}`}>
                Stories <ChevronDown size={14} />
              </Link>
              <div className="dropdown-menu">
                <Link to="/stories?tab=field" className="dropdown-link">From the Field</Link>
                <Link to="/stories?tab=beneficiaries" className="dropdown-link">From the Beneficiaries</Link>
                <Link to="/stories?tab=stakeholders" className="dropdown-link">From the Stakeholders</Link>
              </div>
            </li>

            <li className="nav-item">
              <Link to="/events" className={`nav-link ${isActive('/events') ? 'active' : ''}`}>Events</Link>
            </li>

            <li className="nav-item">
              <Link to="/useful-links" className={`nav-link ${isActive('/useful-links') ? 'active' : ''}`}>Useful Links</Link>
            </li>

            {/* Get Involved Dropdown */}
            <li className="nav-item">
              <Link to="/get-involved" className={`nav-link ${location.pathname.startsWith('/get-involved') ? 'active' : ''}`}>
                Get Involved <ChevronDown size={14} />
              </Link>
              <div className="dropdown-menu">
                <Link to="/get-involved?tab=collaborate" className="dropdown-link">Collaborate with Us</Link>
                <Link to="/get-involved?tab=volunteer" className="dropdown-link">Volunteer with Us</Link>
                <Link to="/get-involved?tab=vacancies" className="dropdown-link">Vacancies</Link>
              </div>
            </li>

            <li className="nav-item">
              <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact Us</Link>
            </li>
          </ul>

          {/* Action Button CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn-gold btn-sm" onClick={onOpenDonate}>
              <Heart size={16} fill="currentColor" /> Donate
            </button>

            {/* Mobile Hamburger Toggle */}
            <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: 80,
          left: 0,
          right: 0,
          bottom: 0,
          background: '#ffffff',
          zIndex: 999,
          padding: '2rem 1.5rem',
          overflowY: 'auto'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Link to="/" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Home</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>About Us</Link>
            <Link to="/focus" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Our Focus</Link>
            <Link to="/programs" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Our Programs</Link>
            <Link to="/stories" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Stories</Link>
            <Link to="/events" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Events</Link>
            <Link to="/useful-links" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Useful Links</Link>
            <Link to="/get-involved" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Get Involved</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} style={{ fontSize: '1.2rem', fontWeight: 700 }}>Contact Us</Link>
            
            <button className="btn btn-gold" onClick={() => { setMobileOpen(false); onOpenDonate(); }} style={{ marginTop: '1rem' }}>
              <Heart size={18} fill="currentColor" /> Donate Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}
