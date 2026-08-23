import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ShieldCheck, Heart, Users, Award, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { ABOUT_SECTIONS, SITE_METADATA } from '../data/ngoContent';

export default function AboutPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') || 'mission';

  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  return (
    <div>
      {/* Header Banner */}
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            About Look Forward Foundation
          </span>
          <h1 className="page-header-title">OUR MISSION & VISION</h1>
          <p className="page-header-subtitle">
            "{SITE_METADATA.motto}"
          </p>

          {/* Subnav Tabs */}
          <div className="subnav-tabs">
            <button
              className={`subnav-tab ${activeTab === 'mission' ? 'active' : ''}`}
              onClick={() => setActiveTab('mission')}
            >
              Mission & Vision
            </button>
            <button
              className={`subnav-tab ${activeTab === 'belief' ? 'active' : ''}`}
              onClick={() => setActiveTab('belief')}
            >
              Our Belief (Dignity)
            </button>
            <button
              className={`subnav-tab ${activeTab === 'approach' ? 'active' : ''}`}
              onClick={() => setActiveTab('approach')}
            >
              Our Approach (4-Stage)
            </button>
            <button
              className={`subnav-tab ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              Our Team
            </button>
            <button
              className={`subnav-tab ${activeTab === 'partners' ? 'active' : ''}`}
              onClick={() => setActiveTab('partners')}
            >
              Partners & Donors
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: 1050 }}>
          {/* TAB 1: MISSION & VISION */}
          {activeTab === 'mission' && (
            <div className="fadeIn">
              <div className="section-title-wrap" style={{ textAlign: 'left', margin: '0 0 2.5rem 0' }}>
                <span className="section-badge">Core Foundation</span>
                <h2 className="section-heading">{ABOUT_SECTIONS.mission.title}</h2>
                <p className="section-subheading">{ABOUT_SECTIONS.mission.subtitle}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                <div className="glass-card" style={{ padding: '2rem', background: 'var(--primary-50)' }}>
                  <h3 style={{ color: 'var(--primary-800)', fontSize: '1.4rem', marginBottom: '1.25rem', fontWeight: 800 }}>Our Vision</h3>
                  {Array.isArray(ABOUT_SECTIONS.mission.vision) ? (
                    ABOUT_SECTIONS.mission.vision.map((p, i) => (
                      <p key={i} style={{ fontSize: '1.025rem', color: 'var(--dark-800)', lineHeight: '1.7', marginBottom: '1rem' }}>
                        {p}
                      </p>
                    ))
                  ) : (
                    <p style={{ fontSize: '1.025rem', color: 'var(--dark-800)', lineHeight: '1.7' }}>
                      {ABOUT_SECTIONS.mission.vision}
                    </p>
                  )}
                </div>
                <div className="glass-card" style={{ padding: '2rem', background: 'rgba(13,148,136,0.06)' }}>
                  <h3 style={{ color: 'var(--teal-600)', fontSize: '1.4rem', marginBottom: '1.25rem', fontWeight: 800 }}>Our Mission</h3>
                  {Array.isArray(ABOUT_SECTIONS.mission.missionText) ? (
                    ABOUT_SECTIONS.mission.missionText.map((p, i) => (
                      <p key={i} style={{ fontSize: '1.025rem', color: 'var(--dark-800)', lineHeight: '1.7', marginBottom: '1rem' }}>
                        {p}
                      </p>
                    ))
                  ) : (
                    <p style={{ fontSize: '1.025rem', color: 'var(--dark-800)', lineHeight: '1.7' }}>
                      {ABOUT_SECTIONS.mission.missionText}
                    </p>
                  )}
                </div>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 800 }}>Key Operational Pillars</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {ABOUT_SECTIONS.mission.pillars.map((pillar, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', padding: '1.25rem', background: 'var(--light-100)', borderRadius: 'var(--radius-md)' }}>
                    <CheckCircle2 size={24} color="var(--teal-600)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <h4 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{pillar.title}</h4>
                      <p style={{ color: 'var(--slate-600)', fontSize: '0.925rem' }}>{pillar.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: OUR BELIEF (DIGNITY) */}
          {activeTab === 'belief' && (
            <div className="fadeIn">
              <div className="section-title-wrap" style={{ textAlign: 'left', margin: '0 0 2.5rem 0' }}>
                <span className="section-badge">Human Dignity Philosophy</span>
                <h2 className="section-heading">{ABOUT_SECTIONS.belief.title}</h2>
                <p className="section-subheading">{ABOUT_SECTIONS.belief.subtitle}</p>
              </div>

              <blockquote style={{ padding: '2rem', background: 'linear-gradient(135deg, var(--dark-900), var(--primary-900))', color: '#ffffff', borderRadius: 'var(--radius-lg)', marginBottom: '3rem', fontSize: '1.15rem', fontStyle: 'italic', lineHeight: '1.8' }}>
                {ABOUT_SECTIONS.belief.deedQuote}
              </blockquote>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {ABOUT_SECTIONS.belief.points.map((point, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '1.75rem' }}>
                    <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--teal-600)', marginBottom: '0.5rem' }}>
                      {point.title}
                    </h4>
                    <p style={{ color: 'var(--dark-700)', lineHeight: '1.6' }}>{point.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: OUR APPROACH */}
          {activeTab === 'approach' && (
            <div className="fadeIn">
              <div className="section-title-wrap" style={{ textAlign: 'left', margin: '0 0 2.5rem 0' }}>
                <span className="section-badge">Methodology</span>
                <h2 className="section-heading">{ABOUT_SECTIONS.approach.title}</h2>
                <p className="section-subheading">{ABOUT_SECTIONS.approach.subtitle}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {ABOUT_SECTIONS.approach.steps.map((st, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--gold-500)', color: 'var(--dark-900)', fontWeight: 800, fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {st.num}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>{st.title}</h4>
                      <p style={{ color: 'var(--slate-600)', lineHeight: '1.6' }}>{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: OUR TEAM */}
          {activeTab === 'team' && (
            <div className="fadeIn">
              <div className="section-title-wrap" style={{ textAlign: 'left', margin: '0 0 2.5rem 0' }}>
                <span className="section-badge">Leadership</span>
                <h2 className="section-heading">Our Leadership & Team</h2>
                <p className="section-subheading">Dedicated leaders and trustees driving transparent, high-impact community transformation.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {ABOUT_SECTIONS.team.map((member, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                    <img src={member.image} alt={member.name} style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.2rem' }}>{member.name}</h4>
                      <div style={{ color: 'var(--teal-600)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{member.role}</div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: '1.5' }}>{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: OUR PARTNERS */}
          {activeTab === 'partners' && (
            <div className="fadeIn">
              <div className="section-title-wrap" style={{ textAlign: 'left', margin: '0 0 2.5rem 0' }}>
                <span className="section-badge">Collaborators</span>
                <h2 className="section-heading">Partners & Ecosystem</h2>
                <p className="section-subheading">Organizations and corporate allies enabling our community initiatives.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
                {ABOUT_SECTIONS.partners.map((partner, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--teal-50)', color: 'var(--teal-600)', fontWeight: 800, margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Award size={32} />
                    </div>
                    <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{partner.name}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>{partner.category}</span>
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
