/* ==========================================================================
   LOOK FORWARD FOUNDATION - GOOGLE SHEETS LIVE SOCIAL MEDIA SERVICE
   ========================================================================== */

export const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQjGLuqVUClFB5ICJcyAa5g_n2oa3GIcvzfPTPK3HOXOeOV7eexdLw1GT0heiKxJzqr4mRXM3ZFKTFK/pub?output=csv";

// Official Look Forward Foundation Brand Avatar Logo
export const NGO_BRAND_AVATAR = "/logo.png";

// Helper to convert Google Drive share links into direct web image URLs
export function formatImageUrl(url) {
  if (!url) return '';
  const driveMatch = url.match(/(?:drive\.google\.com\/file\/d\/|drive\.google\.com\/uc\?id=)([^/\?&]+)/);
  if (driveMatch && driveMatch[1]) {
    const fileId = driveMatch[1];
    return `https://lh3.googleusercontent.com/d/${fileId}`;
  }
  return url;
}

// Extract YouTube video ID
export function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? match[1] : null;
}

// Robust CSV Parser that handles multi-line captions inside quoted cells correctly
export function parseCSV(text) {
  const rows = [];
  let currentRow = [];
  let currentVal = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentVal += '"';
        i++; // skip escaped quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      currentRow.push(currentVal.trim());
      currentVal = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++; // skip \n in \r\n
      }
      currentRow.push(currentVal.trim());
      if (currentRow.some(cell => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentVal = '';
    } else {
      currentVal += char;
    }
  }

  if (currentVal || currentRow.length > 0) {
    currentRow.push(currentVal.trim());
    if (currentRow.some(cell => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

export async function fetchLiveSocialFeed() {
  if (!GOOGLE_SHEET_CSV_URL) return [];

  try {
    const response = await fetch(GOOGLE_SHEET_CSV_URL);
    const text = await response.text();
    
    const rows = parseCSV(text);
    if (rows.length <= 1) return [];

    const posts = [];
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i];
      if (!cols || cols.length === 0) continue;

      const platform = (cols[0] || 'instagram').toLowerCase().trim();
      const postLink = cols[1] ? cols[1].trim() : 'https://www.instagram.com/lookforwardfoundation_';
      let rawImage = cols[2] ? cols[2].trim() : '';
      const caption = cols[3] ? cols[3].trim() : '';
      const hashtagsRaw = cols[4] ? cols[4].trim() : '';
      const rawTime = cols[5] ? cols[5].trim() : '';
      const rawLikes = cols[6] ? cols[6].trim() : '';
      const customAvatar = cols[7] ? formatImageUrl(cols[7].trim()) : '';

      if (!platform && !postLink && !caption) continue;

      const youtubeId = platform === 'youtube' ? extractYouTubeId(postLink) : null;
      let mediaUrl = formatImageUrl(rawImage);
      if (platform === 'youtube' && youtubeId && !mediaUrl) {
        mediaUrl = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
      }

      let hashtags = [];
      if (hashtagsRaw) {
        hashtags = hashtagsRaw
          .split(/[\s,]+/)
          .map(t => t.trim())
          .filter(t => t.length > 0)
          .map(t => t.startsWith('#') ? t : `#${t}`);
      }

      const likes = rawLikes !== '' ? parseInt(rawLikes, 10) || 0 : null;

      posts.push({
        id: `gsheet-${i}`,
        platform: platform || 'instagram',
        author: {
          name: 'Look Forward Foundation',
          handle: platform === 'instagram' ? '@lookforwardfoundation_' : '@lookforward_ngo',
          avatar: customAvatar || NGO_BRAND_AVATAR,
        },
        mediaType: platform === 'youtube' ? 'youtube' : 'image',
        mediaUrl,
        rawImage,
        youtubeId,
        caption,
        hashtags,
        likes,
        timestamp: rawTime || 'Recent',
        originalUrl: postLink,
      });
    }

    return posts;
  } catch (error) {
    console.warn("Could not fetch Google Sheet feed:", error);
    return [];
  }
}
