import React, { useState, useEffect, useMemo } from 'react';
import { Globe, Search, RefreshCw, Filter, Sparkles } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, TwitterIcon, LinkedinIcon, FacebookIcon } from '../SocialIcons';
import { SOCIAL_PLATFORMS, POPULAR_HASHTAGS } from '../../data/socialMediaData';
import { fetchLiveSocialFeed } from '../../services/googleSheetsFeed';
import SocialCard from './SocialCard';
import PostModal from './PostModal';

export default function SocialWall({ title = "Live Media Hub", subtitle = "Real-time updates, stories, and video updates aggregated across our official channels." }) {
  const [posts, setPosts] = useState([]);
  const [activePlatform, setActivePlatform] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [activePost, setActivePost] = useState(null);

  const loadPosts = async () => {
    setRefreshing(true);
    const data = await fetchLiveSocialFeed();
    setPosts(data);
    setTimeout(() => setRefreshing(false), 400);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  // Filter posts based on channel tab, search query, and selected hashtag
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      // Platform filter
      if (activePlatform !== 'all' && post.platform !== activePlatform) {
        return false;
      }
      // Search filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesCaption = post.caption.toLowerCase().includes(query);
        const matchesAuthor = post.author.name.toLowerCase().includes(query) || post.author.handle.toLowerCase().includes(query);
        if (!matchesCaption && !matchesAuthor) return false;
      }
      // Hashtag filter
      if (selectedTag !== '') {
        if (!post.hashtags.includes(selectedTag)) return false;
      }
      return true;
    });
  }, [posts, activePlatform, searchQuery, selectedTag]);

  const getPlatformIcon = (platformId) => {
    switch (platformId) {
      case 'instagram': return <InstagramIcon size={16} />;
      case 'youtube': return <YoutubeIcon size={16} />;
      case 'twitter': return <TwitterIcon size={16} />;
      case 'linkedin': return <LinkedinIcon size={16} />;
      case 'facebook': return <FacebookIcon size={16} />;
      default: return <Globe size={16} />;
    }
  };

  const getCountForPlatform = (platformId) => {
    if (platformId === 'all') return posts.length;
    return posts.filter(p => p.platform === platformId).length;
  };

  return (
    <section className="section-padding" style={{ background: 'var(--light-100)', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-title-wrap">
          <span className="section-badge">
            <Sparkles size={14} /> Multi-Channel Social Feed
          </span>
          <h2 className="section-heading">{title}</h2>
          <p className="section-subheading">{subtitle}</p>
        </div>

        {/* Social Feed Controls */}
        <div className="social-hub-header">
          {/* Platform Selector Tabs */}
          <div className="platform-tabs">
            {SOCIAL_PLATFORMS.map((platform) => (
              <button
                key={platform.id}
                className={`tab-btn ${platform.id} ${activePlatform === platform.id ? 'active' : ''}`}
                onClick={() => setActivePlatform(platform.id)}
              >
                {getPlatformIcon(platform.id)}
                <span>{platform.label}</span>
                <span className="tab-count">{getCountForPlatform(platform.id)}</span>
              </button>
            ))}
          </div>

          {/* Search & Hashtag Bar */}
          <div className="search-filter-bar">
            <div className="search-input-wrap">
              <Search size={18} color="var(--slate-400)" />
              <input
                type="text"
                placeholder="Search media wall by topic or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="hashtag-pills">
              <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <Filter size={12} /> Tags:
              </span>
              <button
                className={`hashtag-pill ${selectedTag === '' ? 'active' : ''}`}
                onClick={() => setSelectedTag('')}
              >
                All Tags
              </button>
              {POPULAR_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  className={`hashtag-pill ${selectedTag === tag ? 'active' : ''}`}
                  onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Refresh Action Button */}
            <button
              className="btn btn-outline btn-sm"
              onClick={loadPosts}
              title="Sync Live Feed"
              style={{ flexShrink: 0 }}
            >
              <RefreshCw size={14} className={refreshing ? 'spin-animation' : ''} />
              {refreshing ? 'Syncing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Social Cards Grid */}
        {filteredPosts.length > 0 ? (
          <div className="social-grid">
            {filteredPosts.map((post) => (
              <SocialCard
                key={post.id}
                post={post}
                onSelectPost={(p) => setActivePost(p)}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 1.5rem', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px dashed var(--slate-300)' }}>
            <Globe size={48} color="var(--teal-600)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.5rem' }}>Live Social Media Feed Ready</h3>
            <p style={{ color: 'var(--slate-500)', fontSize: '0.95rem', maxWidth: 500, margin: '0 auto 1.25rem auto', lineHeight: '1.6' }}>
              Your live social media feed is connected! Add your post links and captions to display your posts live.
            </p>
            <button
              className="btn btn-outline btn-sm"
              onClick={loadPosts}
            >
              <RefreshCw size={14} /> Refresh Feed Now
            </button>
          </div>
        )}
      </div>

      {/* Post Modal Lightbox */}
      {activePost && (
        <PostModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </section>
  );
}
