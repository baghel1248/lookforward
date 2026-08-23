import React, { useState, useEffect } from 'react';
import { GIVERS_DATA } from '../data/giversData';
import { fetchLiveGiversFeed } from '../services/googleSheetsGivers';
import { 
  FileText, 
  Award, 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Clock, 
  X, 
  ChevronRight,
  Search,
  Loader2,
  RefreshCw
} from 'lucide-react';

export default function GiversSection({ onOpenConnect, sheetCsvUrl = null }) {
  const [givers, setGivers] = useState(GIVERS_DATA);
  const [loading, setLoading] = useState(false);
  const [selectedGiver, setSelectedGiver] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch live Givers from Google Sheet if sheet URL is provided or available
  const loadGivers = async () => {
    if (!sheetCsvUrl) return;
    setLoading(true);
    try {
      const liveData = await fetchLiveGiversFeed(sheetCsvUrl);
      if (liveData && liveData.length > 0) {
        setGivers(liveData);
      }
    } catch (err) {
      console.error('Failed to load Givers from Google Sheet:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sheetCsvUrl) {
      loadGivers();
    }
  }, [sheetCsvUrl]);

  // Extract unique categories dynamically from current givers data
  const categories = ['All', ...Array.from(new Set(givers.map(g => g.category).filter(Boolean)))];

  const filteredGivers = givers.filter(giver => {
    const matchesCategory = activeCategory === 'All' || giver.category === activeCategory;
    const matchesSearch = giver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          giver.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (giver.expertise && giver.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #edf2f7 100%)', position: 'relative' }}>
      <div className="container">
        {/* Section Title & Subtitle as requested */}
        <div className="section-title-wrap" style={{ textAlign: 'center', maxWidth: 850, margin: '0 auto 3rem' }}>
          <h2 className="section-heading" style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--dark-900)', marginTop: '0.75rem', marginBottom: '1rem' }}>
            Mentors To Guide You
          </h2>
          <p className="section-subheading" style={{ fontSize: '1.15rem', color: 'var(--slate-600)', lineHeight: '1.7' }}>
            Connect with our experienced professionals and entrepreneurs dedicated to mentoring and guiding you
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', background: '#ffffff', padding: '1rem 1.5rem', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  border: 'none',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: activeCategory === cat ? 'var(--primary-600)' : '#f1f5f9',
                  color: activeCategory === cat ? '#ffffff' : 'var(--slate-600)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input & Refresh */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', minWidth: 240, flexGrow: 1, maxWidth: 360 }}>
            <div style={{ position: 'relative', width: '100%' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
              <input
                type="text"
                placeholder="Search Giver by name or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 1rem 0.55rem 2.25rem',
                  borderRadius: '20px',
                  border: '1px solid var(--slate-200)',
                  fontSize: '0.85rem',
                  outline: 'none'
                }}
              />
            </div>
            {sheetCsvUrl && (
              <button
                onClick={loadGivers}
                disabled={loading}
                title="Refresh Live Mentors Feed"
                style={{
                  padding: '0.55rem',
                  borderRadius: '50%',
                  border: '1px solid var(--slate-200)',
                  background: '#ffffff',
                  color: 'var(--slate-600)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              </button>
            )}
          </div>
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--slate-500)' }}>
            <Loader2 size={32} className="animate-spin" style={{ margin: '0 auto 1rem', color: 'var(--primary-600)' }} />
            <p>Syncing live mentors feed...</p>
          </div>
        ) : (
          /* Givers Card Grid */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredGivers.map((giver) => (
              <div
                key={giver.id}
                className="giver-card glass-card"
                style={{
                  background: '#ffffff',
                  borderRadius: '20px',
                  padding: '1.75rem',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                <div>
                  {/* Header: Photo & Role */}
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <img
                      src={giver.image}
                      alt={giver.name}
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '3px solid var(--primary-500)',
                        boxShadow: '0 4px 12px rgba(2, 181, 165, 0.2)'
                      }}
                    />
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--dark-900)', marginBottom: '0.2rem' }}>
                        {giver.name}
                      </h3>
                      <div style={{ fontSize: '0.85rem', color: 'var(--primary-700)', fontWeight: 700, marginBottom: '0.25rem' }}>
                        {giver.role}
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--slate-500)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <Clock size={12} /> {giver.experience}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <MapPin size={12} /> {giver.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Short Bio */}
                  <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', lineHeight: '1.5', marginBottom: '1.25rem', height: '2.7rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {giver.shortBio}
                  </p>

                  {/* Expertise Badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                    {giver.expertise && giver.expertise.map((skill, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '0.25rem 0.6rem',
                          borderRadius: '12px',
                          background: '#f0fdfa',
                          color: '#0f766e',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          border: '1px solid #ccfbf1'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--slate-100)' }}>
                  <button
                    onClick={() => setSelectedGiver(giver)}
                    className="btn btn-outline btn-sm"
                    style={{
                      width: '100%',
                      borderRadius: '12px',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      padding: '0.6rem 0.75rem',
                      justifyContent: 'center',
                      borderColor: 'var(--primary-600)',
                      color: 'var(--primary-700)',
                      background: 'rgba(2, 181, 165, 0.05)'
                    }}
                  >
                    <FileText size={15} /> Detailed CV
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DETAILED CV MODAL */}
      {selectedGiver && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setSelectedGiver(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              maxWidth: 750,
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Banner */}
            <div style={{ background: 'linear-gradient(135deg, #0A0F26 0%, #1e293b 100%)', padding: '2rem', borderRadius: '24px 24px 0 0', color: '#ffffff', position: 'relative' }}>
              <button
                onClick={() => setSelectedGiver(null)}
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: '#ffffff',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <img
                  src={selectedGiver.image}
                  alt={selectedGiver.name}
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '4px solid var(--primary-400)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
                  }}
                />
                <div>
                  <span style={{ background: 'var(--primary-500)', color: '#ffffff', padding: '0.2rem 0.6rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    {selectedGiver.category}
                  </span>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', margin: '0.4rem 0 0.2rem' }}>
                    {selectedGiver.name}
                  </h2>
                  <div style={{ fontSize: '1rem', color: 'var(--primary-300)', fontWeight: 600 }}>
                    {selectedGiver.role}
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--slate-300)' }}>
                    <span>📍 {selectedGiver.location}</span>
                    <span>⏳ {selectedGiver.experience} Experience</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body: CV Content */}
            <div style={{ padding: '2rem' }}>
              {/* Executive Summary */}
              {selectedGiver.cv?.summary && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark-900)', marginBottom: '0.75rem' }}>
                    <FileText size={18} style={{ color: 'var(--primary-600)' }} /> Professional Executive Summary
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--slate-700)', lineHeight: '1.7', background: '#f8fafc', padding: '1rem 1.25rem', borderRadius: '12px', borderLeft: '4px solid var(--primary-500)' }}>
                    {selectedGiver.cv.summary}
                  </p>
                </div>
              )}

              {/* Core Competencies */}
              {selectedGiver.cv?.coreCompetencies && selectedGiver.cv.coreCompetencies.length > 0 && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark-900)', marginBottom: '0.75rem' }}>
                    <Award size={18} style={{ color: 'var(--primary-600)' }} /> Core Competencies & Expertise
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem' }}>
                    {selectedGiver.cv.coreCompetencies.map((comp, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--slate-700)', background: '#f1f5f9', padding: '0.5rem 0.75rem', borderRadius: '8px' }}>
                        <ChevronRight size={14} style={{ color: 'var(--primary-600)', flexShrink: 0 }} />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Experience Highlights */}
              {selectedGiver.cv?.experienceHighlights && selectedGiver.cv.experienceHighlights.length > 0 && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark-900)', marginBottom: '0.75rem' }}>
                    <Briefcase size={18} style={{ color: 'var(--primary-600)' }} /> Career Milestones & Leadership Roles
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {selectedGiver.cv.experienceHighlights.map((exp, idx) => (
                      <div key={idx} style={{ borderLeft: '2px solid var(--primary-400)', paddingLeft: '1rem' }}>
                        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--dark-900)' }}>{exp.title}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--primary-700)', fontWeight: 600 }}>{exp.organization} • {exp.period}</div>
                        <div style={{ fontSize: '0.88rem', color: 'var(--slate-600)', marginTop: '0.25rem' }}>{exp.details}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {selectedGiver.cv?.education && selectedGiver.cv.education.length > 0 && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark-900)', marginBottom: '0.75rem' }}>
                    <GraduationCap size={18} style={{ color: 'var(--primary-600)' }} /> Education & Credentials
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedGiver.cv.education.map((edu, idx) => (
                      <div key={idx} style={{ fontSize: '0.9rem', color: 'var(--slate-800)', background: '#fafafa', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid #f0f0f0' }}>
                        <strong style={{ color: 'var(--dark-900)' }}>{edu.degree}</strong> — <span style={{ color: 'var(--slate-600)' }}>{edu.institution}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mentorship Focus */}
              {selectedGiver.cv?.mentorshipFocus && (
                <div style={{ marginBottom: '1.5rem', background: '#ecfdf5', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #a7f3d0' }}>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#065f46', marginBottom: '0.25rem' }}>
                    🎯 Guidance & Mentorship Focus for Seekers
                  </h5>
                  <p style={{ fontSize: '0.88rem', color: '#047857', margin: 0 }}>
                    {selectedGiver.cv.mentorshipFocus}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--slate-200)' }}>
                <button
                  onClick={() => setSelectedGiver(null)}
                  className="btn btn-primary"
                  style={{ borderRadius: '12px', padding: '0.6rem 1.5rem' }}
                >
                  Close CV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
