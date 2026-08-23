import React from 'react';
import { Sparkles } from 'lucide-react';
import SocialWall from '../components/SocialFeed/SocialWall';

export default function LiveMediaPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <span className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>
            <Sparkles size={14} /> Official Social Channels
          </span>
          <h1 className="page-header-title">LIVE MEDIA HUB</h1>
          <p className="page-header-subtitle">
            Explore live updates, stories, video reports, and posts aggregated directly from our official Instagram, YouTube, X (Twitter), LinkedIn, and Facebook channels.
          </p>
        </div>
      </div>

      {/* Social Wall Aggregator */}
      <SocialWall
        title="All Social Media Feeds"
        subtitle="Filter by platform, search by topic, or click hashtags to explore posts in real-time."
      />
    </div>
  );
}
