import React, { useState } from 'react';
import { Heart, ShieldCheck, CheckCircle2, Lock, Sparkles, Award } from 'lucide-react';

export default function DonatePage() {
  const [frequency, setFrequency] = useState('one-time');
  const [amount, setAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState('');
  const [cause, setCause] = useState('general');
  const [submitted, setSubmitted] = useState(false);

  const presetAmounts = [25, 50, 100, 250, 500];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedFinalAmount = customAmount ? parseFloat(customAmount) : amount;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            <Sparkles size={14} /> Tax Exempt Under Section 80G
          </span>
          <h1 className="page-header-title">INVEST IN HUMAN DIGNITY</h1>
          <p className="page-header-subtitle">
            100% of your gift directly supports high-impact education, mobile healthcare clinics, and women's self-reliance programs.
          </p>
        </div>
      </div>

      <section className="section-padding" style={{ background: 'var(--light-100)' }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <div className="glass-card" style={{ padding: '2.5rem', background: '#ffffff' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ width: 64, height: 64, background: 'rgba(16,185,129,0.1)', color: 'var(--primary-600)', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <CheckCircle2 size={36} />
                </div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>Thank You for Your Generosity!</h2>
                <p style={{ color: 'var(--slate-500)', fontSize: '1rem', marginBottom: '1.5rem' }}>
                  Your donation of <strong>${selectedFinalAmount || 100}</strong> directly preserves dignity and creates opportunity.
                </p>
                <div style={{ background: 'var(--light-100)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', color: 'var(--slate-500)' }}>
                  📄 Your certified 80G tax receipt preview has been emailed to your registered address.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', background: 'var(--light-200)', padding: '0.35rem', borderRadius: 'var(--radius-full)', marginBottom: '2rem' }}>
                  <button
                    type="button"
                    className={`btn ${frequency === 'one-time' ? 'btn-primary' : ''}`}
                    onClick={() => setFrequency('one-time')}
                    style={{ borderRadius: 'var(--radius-full)' }}
                  >
                    One-Time Gift
                  </button>
                  <button
                    type="button"
                    className={`btn ${frequency === 'monthly' ? 'btn-primary' : ''}`}
                    onClick={() => setFrequency('monthly')}
                    style={{ borderRadius: 'var(--radius-full)' }}
                  >
                    Monthly Sustainer
                  </button>
                </div>

                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                  Choose Donation Amount:
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setAmount(amt); setCustomAmount(''); }}
                      style={{
                        padding: '0.75rem 0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: 800,
                        fontSize: '1rem',
                        border: amount === amt && !customAmount ? '2px solid var(--teal-600)' : '1px solid var(--light-300)',
                        background: amount === amt && !customAmount ? 'rgba(13,148,136,0.1)' : '#ffffff',
                        color: amount === amt && !customAmount ? 'var(--teal-600)' : 'var(--dark-800)'
                      }}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                <div style={{ marginBottom: '1.75rem' }}>
                  <input
                    type="number"
                    placeholder="Or enter custom amount ($)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1.25rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--light-300)',
                      outline: 'none',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    Select Impact Fund:
                  </label>
                  <select
                    value={cause}
                    onChange={(e) => setCause(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1.25rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--light-300)',
                      outline: 'none',
                      fontSize: '0.95rem',
                      background: '#ffffff'
                    }}
                  >
                    <option value="general">General Dignity Fund (Where Needed Most)</option>
                    <option value="education">Child Education & Smart Classrooms</option>
                    <option value="healthcare">Mobile Health Vans & Medicines</option>
                    <option value="livelihood">Women Tailoring Guilds & Skill Training</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.1rem' }}>
                  <Lock size={18} /> Complete ${selectedFinalAmount || 100} Contribution
                </button>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.25rem', fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                  <ShieldCheck size={16} color="var(--teal-600)" /> 256-Bit SSL Encrypted • 80G Tax Exemption Eligible
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
