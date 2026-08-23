import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Users, Handshake, Briefcase, CheckCircle2, Send, MapPin, Clock } from 'lucide-react';
import { VACANCIES } from '../data/ngoContent';

export default function GetInvolvedPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') || 'collaborate';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            Join the Movement
          </span>
          <h1 className="page-header-title">GET INVOLVED</h1>
          <p className="page-header-subtitle">
            Collaborate as an institution, volunteer your skills, or join our team full-time.
          </p>

          <div className="subnav-tabs">
            <button
              className={`subnav-tab ${activeTab === 'collaborate' ? 'active' : ''}`}
              onClick={() => setActiveTab('collaborate')}
            >
              Collaborate With Us
            </button>
            <button
              className={`subnav-tab ${activeTab === 'volunteer' ? 'active' : ''}`}
              onClick={() => setActiveTab('volunteer')}
            >
              Volunteer With Us
            </button>
            <button
              className={`subnav-tab ${activeTab === 'vacancies' ? 'active' : ''}`}
              onClick={() => setActiveTab('vacancies')}
            >
              Vacancies
            </button>
          </div>
        </div>
      </div>

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: 850 }}>
          {formSubmitted && (
            <div style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--primary-700)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700 }}>
              <CheckCircle2 size={20} /> Thank you for submitting! Our partnerships team will reach out within 24 hours.
            </div>
          )}

          {/* TAB 1: COLLABORATE WITH US */}
          {activeTab === 'collaborate' && (
            <div className="fadeIn">
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <Handshake size={48} color="var(--teal-600)" style={{ marginBottom: '1rem' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>CSR & Institutional Partnerships</h2>
                <p style={{ color: 'var(--slate-500)', fontSize: '1rem' }}>
                  Partner with Look Forward Foundation to execute sustainable Corporate Social Responsibility (CSR) programs aligned with SDGs.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Organization Name</label>
                    <input type="text" placeholder="e.g. Acme Corp" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Contact Person</label>
                    <input type="text" placeholder="Your Name" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Work Email</label>
                    <input type="email" placeholder="name@company.com" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Phone Number</label>
                    <input type="tel" placeholder="+91 98765 00000" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Collaboration Domain</label>
                  <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none', background: '#fff' }}>
                    <option>Child Education & Smart Classrooms</option>
                    <option>Mobile Medical Clinic Vans</option>
                    <option>Women Tailoring & Skill Guilds</option>
                    <option>Environmental Action & Afforestation</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Proposal Summary</label>
                  <textarea rows={4} placeholder="Describe how your organization would like to collaborate..." style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }}></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16} /> Submit Collaboration Request
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: VOLUNTEER WITH US */}
          {activeTab === 'volunteer' && (
            <div className="fadeIn">
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <Users size={48} color="var(--gold-500)" style={{ marginBottom: '1rem' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Volunteer Application</h2>
                <p style={{ color: 'var(--slate-500)', fontSize: '1rem' }}>
                  Give your time and talents to mentor students, support medical camps, or capture field stories.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Full Name</label>
                    <input type="text" placeholder="Your Full Name" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Email Address</label>
                    <input type="email" placeholder="you@email.com" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>Preferred Volunteer Role</label>
                  <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--light-300)', outline: 'none', background: '#fff' }}>
                    <option>Weekend Child Educator / Tutor</option>
                    <option>Medical Camp Assistant</option>
                    <option>Social Media Storyteller & Photographer</option>
                    <option>Tree Plantation Volunteer</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16} /> Register as Volunteer
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: VACANCIES */}
          {activeTab === 'vacancies' && (
            <div className="fadeIn">
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <Briefcase size={48} color="var(--teal-600)" style={{ marginBottom: '1rem' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Career Vacancies</h2>
                <p style={{ color: 'var(--slate-500)', fontSize: '1rem' }}>
                  Join our full-time team and build a meaningful career in social sector development.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {VACANCIES.map((job, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.4rem' }}>{job.title}</h4>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={14} /> {job.location}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={14} /> {job.type}</span>
                        <span>Exp: {job.exp}</span>
                      </div>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => alert(`Applying for ${job.title}... Please send CV to careers@lookforward.in`)}>
                      Apply Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
