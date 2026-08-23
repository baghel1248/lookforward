import React from 'react';
import { BookOpen, HeartPulse, Briefcase, Trees, CheckCircle2 } from 'lucide-react';
import { FOCUS_AREAS } from '../data/ngoContent';

export default function FocusPage() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            Impact Pillars
          </span>
          <h1 className="page-header-title">OUR FOCUS AREAS</h1>
          <p className="page-header-subtitle">
            Addressing interconnected community challenges through targeted, dignity-preserving programs.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            {FOCUS_AREAS.map((item, idx) => (
              <div
                key={item.id}
                className="glass-card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: idx % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr',
                  gap: '3rem',
                  padding: '2.5rem',
                  alignItems: 'center'
                }}
              >
                <div style={{ order: idx % 2 === 0 ? 1 : 2 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', background: 'rgba(13,148,136,0.1)', color: 'var(--teal-600)', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Pillar {idx + 1}
                  </div>
                  <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{item.title}</h2>
                  <p style={{ fontSize: '1.05rem', color: 'var(--slate-500)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                    {item.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '2rem', padding: '1.25rem', background: 'var(--light-100)', borderRadius: 'var(--radius-md)' }}>
                    <div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--teal-600)' }}>{item.stat}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>{item.statLabel}</div>
                    </div>
                  </div>
                </div>

                <div style={{ order: idx % 2 === 0 ? 2 : 1 }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
