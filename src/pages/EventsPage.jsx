import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { EVENTS } from '../data/ngoContent';

export default function EventsPage() {
  const [registeredEvent, setRegisteredEvent] = useState(null);

  const handleRSVP = (title) => {
    setRegisteredEvent(title);
    setTimeout(() => setRegisteredEvent(null), 3500);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            Community Gatherings
          </span>
          <h1 className="page-header-title">EVENTS & CONCLAVES</h1>
          <p className="page-header-subtitle">
            Join our upcoming awareness rallies, volunteer drives, webinars, and national dignity conclaves.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ background: 'var(--light-100)' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          {registeredEvent && (
            <div style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--primary-700)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700 }}>
              <CheckCircle2 size={20} /> You have successfully registered RSVP for "{registeredEvent}". Event details emailed!
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {EVENTS.map((ev, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', overflow: 'hidden', background: '#ffffff' }}>
                <img src={ev.image} alt={ev.title} style={{ width: '100%', height: '100%', minHeight: 220, objectFit: 'cover' }} />
                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--teal-600)', background: 'rgba(13,148,136,0.1)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', width: 'fit-content', marginBottom: '0.75rem' }}>
                    {ev.type}
                  </span>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>{ev.title}</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem', color: 'var(--slate-500)', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={14} color="var(--teal-600)" /> {ev.date}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Clock size={14} color="var(--teal-600)" /> {ev.time}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={14} color="var(--teal-600)" /> {ev.location}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--dark-700)', marginBottom: '1.25rem' }}>{ev.desc}</p>

                  <button className="btn btn-primary btn-sm" onClick={() => handleRSVP(ev.title)} style={{ width: 'fit-content' }}>
                    RSVP / Register Now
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
