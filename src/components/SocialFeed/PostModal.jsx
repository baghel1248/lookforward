import React from 'react';
import { X, Heart, ExternalLink, CheckCircle2 } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, TwitterIcon, LinkedinIcon, FacebookIcon } from '../SocialIcons';
import { NGO_BRAND_AVATAR } from '../../services/googleSheetsFeed';

export default function PostModal({ post, onClose }) {
  if (!post) return null;

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'instagram': return <InstagramIcon size={18} />;
      case 'youtube': return <YoutubeIcon size={18} />;
      case 'twitter': return <TwitterIcon size={18} />;
      case 'linkedin': return <LinkedinIcon size={18} />;
      case 'facebook': return <FacebookIcon size={18} />;
      default: return null;
    }
  };

  const handleImageError = (e) => {
    const currentSrc = e.target.src;
    if (currentSrc.includes('lh3.googleusercontent.com') && post.rawImage) {
      const driveMatch = post.rawImage.match(/(?:file\/d\/|id=)([^/\?&]+)/);
      if (driveMatch && driveMatch[1]) {
        e.target.src = `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1000`;
        return;
      }
    }
    if (currentSrc.includes('drive.google.com/thumbnail') && post.rawImage) {
      const driveMatch = post.rawImage.match(/(?:file\/d\/|id=)([^/\?&]+)/);
      if (driveMatch && driveMatch[1]) {
        e.target.src = `https://drive.google.com/uc?export=view&id=${driveMatch[1]}`;
        return;
      }
    }
    e.target.src = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} title="Close Lightbox">
          <X size={20} />
        </button>

        {/* Media Side */}
        <div className="modal-media-side">
          {post.mediaType === 'youtube' && post.youtubeId ? (
            <iframe
              src={`https://www.youtube.com/embed/${post.youtubeId}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <img
              src={post.mediaUrl || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'}
              alt={post.caption || 'Post image'}
              referrerPolicy="no-referrer"
              onError={handleImageError}
            />
          )}
        </div>

        {/* Info & Caption Side */}
        <div className="modal-info-side">
          {/* Author Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--light-300)', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <img
                src={post.author.avatar}
                alt={post.author.name}
                style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
                onError={(e) => { e.target.src = NGO_BRAND_AVATAR; }}
              />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  {post.author.name} <CheckCircle2 size={16} color="var(--teal-600)" fill="var(--teal-600)" />
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>{post.author.handle}</div>
              </div>
            </div>
            
            <div className={`platform-badge ${post.platform}`} style={{ width: 36, height: 36 }}>
              {getPlatformIcon(post.platform)}
            </div>
          </div>

          {/* Full Scrollable Caption Body */}
          <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--dark-800)', marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>
              {post.caption}
            </div>

            {/* Hashtags */}
            {post.hashtags && post.hashtags.length > 0 && (
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {post.hashtags.map((tag, idx) => (
                  <span key={idx} style={{ padding: '0.3rem 0.75rem', background: 'rgba(13,148,136,0.1)', color: 'var(--teal-600)', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 600 }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Fixed Modal Footer */}
          <div style={{ flexShrink: 0 }}>
            {/* Stats Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1rem', background: 'var(--light-100)', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.9rem', fontWeight: 600 }}>
                {post.likes !== null && post.likes !== undefined && post.likes > 0 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Heart size={16} color="#e11d48" fill="#e11d48" /> {post.likes} Likes
                  </span>
                ) : (
                  <span style={{ fontSize: '0.85rem', color: 'var(--teal-600)', fontWeight: 600 }}>
                    Official Community Update
                  </span>
                )}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>{post.timestamp || 'Recent'}</span>
            </div>

            {/* Action Link to Native Platform */}
            <a
              href={post.originalUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              View Original Post on {post.platform.toUpperCase()} <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
