import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, ArrowRight, ShieldCheck, Sparkles, BookOpen, 
  HeartPulse, Briefcase, Trees, Users, Calendar, MapPin, ExternalLink, Loader2 
} from 'lucide-react';
import GiversSection from '../components/GiversSection';
import { FOCUS_AREAS, PROGRAMS, STORIES_DATA, EVENTS } from '../data/ngoContent';
import { fetchLiveSocialFeed } from '../services/googleSheetsFeed';
import { InstagramIcon, FacebookIcon, YoutubeIcon, LinkedinIcon, TwitterIcon } from '../components/SocialIcons';

// Platform Icon Helper
const getPlatformIcon = (platform) => {
  switch (platform ? platform.toLowerCase() : '') {
    case 'instagram': return <InstagramIcon size={14} />;
    case 'facebook': return <FacebookIcon size={14} />;
    case 'youtube': return <YoutubeIcon size={14} />;
    case 'linkedin': return <LinkedinIcon size={14} />;
    case 'twitter':
    case 'x': return <TwitterIcon size={14} />;
    default: return <InstagramIcon size={14} />;
  }
};

export default function HomePage({ onOpenDonate }) {
  const [heroPosts, setHeroPosts] = useState([]);
  const [loadingFeed, setLoadingFeed] = useState(true);

  useEffect(() => {
    async function loadLiveFeed() {
      try {
        const livePosts = await fetchLiveSocialFeed();
        if (livePosts && livePosts.length > 0) {
          setHeroPosts(livePosts);
        }
      } catch (err) {
        console.warn("Could not load Google Sheet feed for hero section:", err);
      } finally {
        setLoadingFeed(false);
      }
    }
    loadLiveFeed();
  }, []);

  return (
    <div>
      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="hero-bg-overlay"></div>
        <div className="container">
          <div className="hero-grid">
            {/* Left Hero Text Content */}
            <div>
              <h1 className="hero-title">
                Empowering Communities, <span>Transforming Futures</span>
              </h1>
            </div>

            {/* Right Hero Social Media Down-Scroll Feed */}
            <div className="hero-social-feed-container">
              <div className="hero-social-feed-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className="live-dot" />
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#ffffff', letterSpacing: '0.5px' }}>
                    LIVE SOCIAL MEDIA FEED
                  </span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--teal-400)', fontWeight: 600 }}>
                  Down Scroll ↓
                </span>
              </div>

              <div className="hero-social-down-scroll">
                {loadingFeed ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--slate-400)', padding: '2rem' }}>
                    <Loader2 size={28} className="animate-spin" style={{ marginBottom: '0.5rem', color: 'var(--teal-400)' }} />
                    <span style={{ fontSize: '0.85rem' }}>Loading live social media feed...</span>
                  </div>
                ) : heroPosts.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--slate-400)', fontSize: '0.85rem' }}>
                    No posts available in social media feed yet.
                  </div>
                ) : (
                  heroPosts.map((post) => (
                    <div key={post.id} className="hero-social-mini-card">
                      <div className="hero-social-card-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <img 
                            src={post.author.avatar} 
                            alt="Logo" 
                            style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} 
                          />
                          <div>
                            <div style={{ fontSize: '0.825rem', fontWeight: 700, color: '#ffffff' }}>{post.author.name}</div>
                            <div style={{ fontSize: '0.725rem', color: 'var(--slate-400)' }}>{post.author.handle}</div>
                          </div>
                        </div>
                        <div className={`platform-badge platform-${post.platform}`}>
                          {getPlatformIcon(post.platform)}
                          <span style={{ textTransform: 'capitalize', fontSize: '0.75rem', fontWeight: 600 }}>{post.platform}</span>
                        </div>
                      </div>

                      {post.mediaUrl && (
                        <div className="hero-social-card-media">
                          <img 
                            src={post.mediaUrl} 
                            alt={post.caption || "Social post image"} 
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                          {post.platform === 'youtube' && (
                            <div className="hero-play-overlay">
                              <div className="hero-play-button">▶</div>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="hero-social-card-body">
                        <p style={{ fontSize: '0.825rem', color: 'var(--slate-300)', lineHeight: 1.5, margin: '0 0 0.75rem 0', whiteSpace: 'pre-line' }}>
                          {post.caption}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                            {post.hashtags && post.hashtags.map((tag, idx) => (
                              <span key={idx} style={{ fontSize: '0.725rem', color: 'var(--teal-400)', fontWeight: 600 }}>
                                {tag}
                              </span>
                            ))}
                          </div>
                          <a
                            href={post.originalUrl}
                            target="_blank"
                            rel="noreferrer"
                            style={{ fontSize: '0.75rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}
                          >
                            View Post <ExternalLink size={12} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Impact Counter Bar - Hidden until targets are achieved
      <div className="container">
        <div className="impact-bar">
          <div className="impact-grid">
            <div className="impact-item">
              <div className="impact-number">50,000+</div>
              <div className="impact-label">Lives Positively Impacted</div>
            </div>
            <div className="impact-item">
              <div className="impact-number">120+</div>
              <div className="impact-label">Community Field Projects</div>
            </div>
            <div className="impact-item">
              <div className="impact-number">15+</div>
              <div className="impact-label">Cities & Districts Covered</div>
            </div>
            <div className="impact-item">
              <div className="impact-number">80G</div>
              <div className="impact-label">Tax Exempt Certification</div>
            </div>
          </div>
        </div>
      </div>
      */}

      {/* MEET OUR GIVERS SECTION */}
      <GiversSection onOpenConnect={onOpenDonate} />

      {/* Core Focus Section */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-badge">Our Pillars</span>
            <h2 className="section-heading">Areas of Focus</h2>
            <p className="section-subheading">Creating holistic change across fundamental human development pillars.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {FOCUS_AREAS.map((item) => (
              <div key={item.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(13,148,136,0.1)', color: 'var(--teal-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  {item.id === 'education' && <BookOpen size={24} />}
                  {item.id === 'health' && <HeartPulse size={24} />}
                  {item.id === 'livelihood' && <Briefcase size={24} />}
                  {item.id === 'environment' && <Trees size={24} />}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                  {item.desc}
                </p>
                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--light-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, color: 'var(--teal-600)' }}>{item.stat}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>{item.statLabel}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/focus" className="btn btn-outline">
              Learn More About Our Focus Areas <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Active Programs */}
      <section className="section-padding" style={{ background: 'var(--light-100)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-badge">Active Programs</span>
            <h2 className="section-heading">Empowerment Initiatives</h2>
            <p className="section-subheading">Explore our active ground campaigns and their progress goals.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {PROGRAMS.map((prog, idx) => (
              <div key={idx} className="glass-card" style={{ overflow: 'hidden', background: '#ffffff' }}>
                <img src={prog.image} alt={prog.title} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal-600)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                    {prog.category} • {prog.location}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>{prog.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)', marginBottom: '1.25rem' }}>{prog.desc}</p>
                  
                  {/* Progress Bar */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                      <span>Raised: {prog.raised}</span>
                      <span>Target: {prog.target}</span>
                    </div>
                    <div style={{ width: '100%', height: 8, background: 'var(--light-300)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${prog.progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--teal-600), var(--primary-500))' }}></div>
                    </div>
                  </div>

                  <button className="btn btn-primary btn-sm" onClick={onOpenDonate} style={{ width: '100%', justifyContent: 'center' }}>
                    Support This Initiative
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Field Stories Highlight */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-badge">Impact Stories</span>
            <h2 className="section-heading">Voices of Transformation</h2>
            <p className="section-subheading">Read firsthand accounts from beneficiaries, field officers, and partners.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {(Array.isArray(STORIES_DATA) ? STORIES_DATA : STORIES_DATA?.beneficiaries || []).map((story, idx) => (
              <div key={story.id || idx} className="glass-card" style={{ padding: '1.75rem', background: 'var(--light-100)' }}>
                <p style={{ fontStyle: 'italic', fontSize: '1rem', color: 'var(--dark-800)', marginBottom: '1.25rem', lineHeight: '1.6' }}>
                  {story.quote || story.excerpt}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={story.image} alt={story.name || story.author} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{story.name || story.author}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>{story.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/stories" className="btn btn-outline">
              View All Field & Beneficiary Stories <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section style={{ background: 'linear-gradient(135deg, var(--dark-900), var(--primary-900))', color: '#ffffff', padding: '5rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: '#ffffff' }}>
            Join Us in Preserving Dignity
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--slate-400)', marginBottom: '2rem' }}>
            Whether through donating, volunteering your expertise, or collaborating as a corporate partner, your involvement transforms lives.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-gold" onClick={onOpenDonate}>
              <Heart size={18} fill="currentColor" /> Donate Now
            </button>
            <Link to="/get-involved" className="btn btn-outline" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.3)' }}>
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
