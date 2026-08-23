import React from 'react';
import { Play, Heart, ExternalLink } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, TwitterIcon, LinkedinIcon, FacebookIcon } from '../SocialIcons';
import { NGO_BRAND_AVATAR } from '../../services/googleSheetsFeed';

export default function SocialCard({ post, onSelectPost }) {
  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'instagram': return <InstagramIcon size={16} />;
      case 'youtube': return <YoutubeIcon size={16} />;
      case 'twitter': return <TwitterIcon size={16} />;
      case 'linkedin': return <LinkedinIcon size={16} />;
      case 'facebook': return <FacebookIcon size={16} />;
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
    <div className="social-card" onClick={() => onSelectPost(post)}>
      {/* Card Header */}
      <div className="card-author-header">
        <div className="author-info">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="author-avatar"
            onError={(e) => { e.target.src = NGO_BRAND_AVATAR; }}
          />
          <div>
            <div className="author-name">{post.author.name}</div>
            <div className="author-handle">{post.author.handle}</div>
          </div>
        </div>
        <div className={`platform-badge ${post.platform}`} title={`Posted on ${post.platform}`}>
          {getPlatformIcon(post.platform)}
        </div>
      </div>

      {/* Media Container */}
      <div className="card-media-wrap">
        <img
          src={post.mediaUrl || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'}
          alt={post.caption || 'Post image'}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
        {post.mediaType === 'youtube' && (
          <div className="media-play-overlay">
            <Play size={44} fill="#ffffff" />
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="card-body">
        <div className="card-caption" style={{ whiteSpace: 'pre-line' }}>
          {post.caption}
        </div>

        {post.hashtags && post.hashtags.length > 0 && (
          <div className="card-hashtags">
            {post.hashtags.map((tag, idx) => (
              <span key={idx} className="card-tag">{tag}</span>
            ))}
          </div>
        )}

        {/* Card Footer Metrics */}
        <div className="card-footer">
          <div className="engagement-stats">
            {post.likes !== null && post.likes !== undefined && post.likes > 0 ? (
              <span className="stat-item" title="Likes">
                <Heart size={14} color="#e11d48" fill="#e11d48" /> {post.likes}
              </span>
            ) : (
              <span style={{ fontSize: '0.8rem', color: 'var(--teal-600)', fontWeight: 600 }}>
                Verified Official Post
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.78rem' }}>{post.timestamp || 'Recent'}</span>
            <ExternalLink size={14} color="var(--slate-400)" />
          </div>
        </div>
      </div>
    </div>
  );
}
