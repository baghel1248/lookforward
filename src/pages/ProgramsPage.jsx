import React from 'react';
import { Heart, MapPin, Users, Target } from 'lucide-react';
import { PROGRAMS } from '../data/ngoContent';

export default function ProgramsPage({ onOpenDonate }) {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            Ground Action
          </span>
          <h1 className="page-header-title">OUR PROGRAMS</h1>
          <p className="page-header-subtitle">
            Active community initiatives engineered for measurable, long-term empowerment.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ background: 'var(--light-100)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
            {PROGRAMS.map((prog, idx) => (
              <div key={idx} className="glass-card" style={{ overflow: 'hidden', background: '#ffffff' }}>
                <img src={prog.image} alt={prog.title} style={{ width: '100%', height: 240, objectFit: 'cover' }} />
                <div style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--teal-600)', background: 'rgba(13,148,136,0.1)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
                      {prog.category}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--slate-500)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <MapPin size={14} /> {prog.location}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>{prog.title}</h3>
                  <p style={{ fontSize: '0.925rem', color: 'var(--slate-500)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {prog.desc}
                  </p>

                  <div style={{ background: 'var(--light-100)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                      <span>Raised: {prog.raised}</span>
                      <span>Goal: {prog.target}</span>
                    </div>
                    <div style={{ width: '100%', height: 8, background: 'var(--light-300)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${prog.progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--teal-600), var(--primary-500))' }}></div>
                    </div>
                  </div>

                  <button className="btn btn-primary" onClick={onOpenDonate} style={{ width: '100%', justifyContent: 'center' }}>
                    <Heart size={16} fill="currentColor" /> Support This Program
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
