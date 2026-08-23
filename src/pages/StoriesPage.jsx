import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Quote, Calendar, MapPin, UserCheck, MessageSquare } from 'lucide-react';
import { STORIES_DATA } from '../data/ngoContent';

export default function StoriesPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') || 'field';

  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            Real Accounts
          </span>
          <h1 className="page-header-title">STORIES OF DIGNITY</h1>
          <p className="page-header-subtitle">
            Firsthand accounts from ground zero, beneficiary testimonials, and stakeholder perspectives.
          </p>

          <div className="subnav-tabs">
            <button
              className={`subnav-tab ${activeTab === 'field' ? 'active' : ''}`}
              onClick={() => setActiveTab('field')}
            >
              From the Field
            </button>
            <button
              className={`subnav-tab ${activeTab === 'beneficiaries' ? 'active' : ''}`}
              onClick={() => setActiveTab('beneficiaries')}
            >
              From the Beneficiaries
            </button>
            <button
              className={`subnav-tab ${activeTab === 'stakeholders' ? 'active' : ''}`}
              onClick={() => setActiveTab('stakeholders')}
            >
              From the Stakeholders
            </button>
          </div>
        </div>
      </div>

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          {/* FIELD STORIES */}
          {activeTab === 'field' && (
            <div className="fadeIn" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }}>
              {STORIES_DATA.field.map((story) => (
                <div key={story.id} className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', padding: '2rem', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--teal-600)', textTransform: 'uppercase' }}>Field Report • {story.date}</span>
                    <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0 0.75rem 0' }}>{story.title}</h3>
                    <p style={{ fontSize: '0.95rem', color: 'var(--slate-500)', lineHeight: '1.6', marginBottom: '1.25rem' }}>{story.summary}</p>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--dark-800)' }}>By {story.author}</div>
                  </div>
                  <img src={story.image} alt={story.title} style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                </div>
              ))}
            </div>
          )}

          {/* BENEFICIARY STORIES */}
          {activeTab === 'beneficiaries' && (
            <div className="fadeIn" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              {STORIES_DATA.beneficiaries.map((story) => (
                <div key={story.id} className="glass-card" style={{ padding: '2rem', background: 'var(--light-100)', display: 'flex', flexDirection: 'column' }}>
                  <Quote size={32} color="var(--teal-600)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                  <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--dark-800)', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                    {story.quote}
                  </p>
                  <div style={{ padding: '0.8rem 1rem', background: '#ffffff', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--teal-600)', marginBottom: '1.25rem' }}>
                    Impact: {story.impact}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <img src={story.image} alt={story.name} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1rem' }}>{story.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>{story.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STAKEHOLDER STORIES */}
          {activeTab === 'stakeholders' && (
            <div className="fadeIn" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              {STORIES_DATA.stakeholders.map((story) => (
                <div key={story.id} className="glass-card" style={{ padding: '2rem', background: '#ffffff' }}>
                  <Quote size={32} color="var(--gold-500)" style={{ marginBottom: '1rem', opacity: 0.6 }} />
                  <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--dark-800)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {story.quote}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <img src={story.image} alt={story.name} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1rem' }}>{story.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--teal-600)', fontWeight: 600 }}>{story.designation}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
