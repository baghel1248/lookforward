import React from 'react';
import { FileText, Download, ShieldCheck, ExternalLink, Info } from 'lucide-react';
import { USEFUL_LINKS } from '../data/ngoContent';

export default function UsefulLinksPage() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            Resource Hub
          </span>
          <h1 className="page-header-title">USEFUL LINKS & COMPLIANCE</h1>
          <p className="page-header-subtitle">
            Access transparent financial audits, 80G tax exemption certificates, policies, and research publications.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: 850 }}>
          <div className="glass-card" style={{ padding: '2rem', marginBottom: '2.5rem', background: 'var(--primary-50)', borderColor: 'var(--primary-100)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary-800)', fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem' }}>
              <ShieldCheck size={24} /> Financial Integrity & 80G Certification
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--dark-800)', lineHeight: '1.6' }}>
              Look Forward Foundation undergoes annual independent financial audits. All donations are 50% tax deductible under Section 80G of the Indian Income Tax Act. Download our certified documentation below.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {USEFUL_LINKS.map((link, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--light-100)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(13,148,136,0.1)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{link.title}</h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>
                      Category: {link.category} • Size: {link.size}
                    </div>
                  </div>
                </div>

                <a href="#download" onClick={(e) => { e.preventDefault(); alert(`Downloading ${link.title}...`); }} className="btn btn-outline btn-sm">
                  <Download size={14} /> Download
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
