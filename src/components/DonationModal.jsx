import React, { useState } from 'react';
import { X, Heart, ShieldCheck, CheckCircle2, Lock, CreditCard } from 'lucide-react';

export default function DonationModal({ isOpen, onClose }) {
  const [frequency, setFrequency] = useState('one-time');
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [cause, setCause] = useState('general');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const presetAmounts = [25, 50, 100, 250];

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  const selectedFinalAmount = customAmount ? parseFloat(customAmount) : amount;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="glass-card" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '560px',
          width: '100%',
          padding: '2.5rem',
          position: 'relative',
          background: '#ffffff',
          animation: 'fadeIn 0.25s ease'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'var(--light-200)',
            width: 34,
            height: 34,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ width: 64, height: 64, background: 'rgba(16,185,129,0.1)', color: 'var(--primary-600)', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <CheckCircle2 size={36} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Thank You for Your Generosity!</h3>
            <p style={{ color: 'var(--slate-500)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Your donation of <strong>${selectedFinalAmount || 50}</strong> will directly support restoring dignity and hope for those in need.
            </p>
            <div style={{ background: 'var(--light-100)', padding: '1rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--slate-500)' }}>
              📄 Your Section 80G tax exemption receipt preview has been emailed.
            </div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(245,158,11,0.15)', color: 'var(--gold-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Heart size={20} fill="currentColor" />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Support Look Forward</h3>
            </div>
            <p style={{ color: 'var(--slate-500)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Every contribution helps fund quality education, healthcare clinics, and dignity-led community development.
            </p>

            <form onSubmit={handleDonateSubmit}>
              {/* Frequency Selector */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', background: 'var(--light-200)', padding: '0.3rem', borderRadius: 'var(--radius-full)', marginBottom: '1.5rem' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${frequency === 'one-time' ? 'btn-primary' : ''}`}
                  onClick={() => setFrequency('one-time')}
                  style={{ borderRadius: 'var(--radius-full)' }}
                >
                  One-Time Give
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${frequency === 'monthly' ? 'btn-primary' : ''}`}
                  onClick={() => setFrequency('monthly')}
                  style={{ borderRadius: 'var(--radius-full)' }}
                >
                  Monthly Sustainer
                </button>
              </div>

              {/* Amount Presets */}
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Select Contribution Amount:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
                {presetAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => { setAmount(amt); setCustomAmount(''); }}
                    style={{
                      padding: '0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      border: amount === amt && !customAmount ? '2px solid var(--teal-600)' : '1px solid var(--light-300)',
                      background: amount === amt && !customAmount ? 'rgba(13,148,136,0.1)' : '#ffffff',
                      color: amount === amt && !customAmount ? 'var(--teal-600)' : 'var(--dark-800)'
                    }}
                  >
                    ${amt}
                  </button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <div style={{ marginBottom: '1.5rem' }}>
                <input
                  type="number"
                  placeholder="Or enter custom amount ($)"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--light-300)',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                />
              </div>

              {/* Cause Selector */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  Direct Your Impact:
                </label>
                <select
                  value={cause}
                  onChange={(e) => setCause(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--light-300)',
                    outline: 'none',
                    fontSize: '0.9rem',
                    background: '#ffffff'
                  }}
                >
                  <option value="general">General Dignity Fund (Where Needed Most)</option>
                  <option value="education">Project Shiksha: Child Education & Smart Classrooms</option>
                  <option value="healthcare">Swasthya Sewa: Mobile Health Vans</option>
                  <option value="livelihood">Nari Shakti: Women Tailoring Guilds</option>
                </select>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}>
                <Lock size={16} /> Complete ${selectedFinalAmount || 50} Donation
              </button>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem', fontSize: '0.78rem', color: 'var(--slate-500)' }}>
                <ShieldCheck size={14} color="var(--teal-600)" /> 256-Bit Encrypted • 80G Tax Exemption Eligible
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
