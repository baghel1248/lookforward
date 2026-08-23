// Service to fetch dynamic Givers/Mentors data from Google Sheets CSV export

// Default Google Sheet CSV URL for Givers feed (can be updated or passed dynamically)
export const GIVERS_GOOGLE_SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/e/2PACX-1vQjGLuqVUClFB5ICJcyAa5g_n2oa3GIcvzfPTPK3HOXOeOV7eexdLw1GT0heiKxJzqr4mRXM3ZFKTFK/pub?gid=GIVERS_GID&output=csv`;

/**
 * Robust CSV parser that handles quotes, commas inside fields, and newlines
 */
function parseCSV(text) {
  const lines = [];
  let currentLine = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentField += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      currentLine.push(currentField.trim());
      currentField = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      currentLine.push(currentField.trim());
      if (currentLine.some(f => f.length > 0)) {
        lines.push(currentLine);
      }
      currentLine = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField || currentLine.length > 0) {
    currentLine.push(currentField.trim());
    lines.push(currentLine);
  }

  return lines;
}

/**
 * Convert Google Drive share links into direct viewable image URLs
 */
function formatImageUrl(url) {
  if (!url || typeof url !== 'string') return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
  const trimmed = url.trim();
  if (trimmed.includes('drive.google.com')) {
    const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}`;
    }
  }
  return trimmed;
}

export async function fetchLiveGiversFeed(customCsvUrl = null) {
  const targetUrl = customCsvUrl || GIVERS_GOOGLE_SHEET_CSV_URL;
  
  try {
    const response = await fetch(targetUrl);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const csvText = await response.text();
    const rows = parseCSV(csvText);

    if (rows.length < 2) {
      return [];
    }

    const headers = rows[0].map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
    
    const getIndex = (possibleNames) => {
      for (const name of possibleNames) {
        const idx = headers.findIndex(h => h.includes(name));
        if (idx !== -1) return idx;
      }
      return -1;
    };

    const nameIdx = getIndex(['name', 'giver', 'fullname', 'mentor']);
    const roleIdx = getIndex(['role', 'title', 'designation', 'position']);
    const categoryIdx = getIndex(['category', 'domain', 'department']);
    const imageIdx = getIndex(['image', 'photo', 'picture', 'avatar']);
    const experienceIdx = getIndex(['experience', 'exp', 'years']);
    const locationIdx = getIndex(['location', 'city', 'address']);
    const expertiseIdx = getIndex(['expertise', 'skills', 'tags', 'specialization']);
    const shortBioIdx = getIndex(['shortbio', 'bio', 'intro', 'about']);
    const summaryIdx = getIndex(['summary', 'executivesummary', 'cvsummary', 'description']);
    const competenciesIdx = getIndex(['competencies', 'corecompetencies', 'keycompetencies']);
    const experienceHighlightsIdx = getIndex(['experiencehighlights', 'roles', 'milestones', 'workhistory']);
    const educationIdx = getIndex(['education', 'qualification', 'degree']);
    const mentorshipFocusIdx = getIndex(['mentorshipfocus', 'focus', 'guidancefocus']);

    const givers = rows.slice(1).map((row, index) => {
      const name = row[nameIdx] || `Giver ${index + 1}`;
      const role = row[roleIdx] || 'Mentor & Giver';
      const category = row[categoryIdx] || 'Mentorship';
      const rawImage = row[imageIdx] || '';
      const image = formatImageUrl(rawImage);
      const experience = row[experienceIdx] || 'Experienced';
      const location = row[locationIdx] || 'India';
      
      const rawExpertise = row[expertiseIdx] || '';
      const expertise = rawExpertise ? rawExpertise.split(/[,;|]/).map(s => s.trim()).filter(Boolean) : ['Mentorship', 'Guidance'];
      
      const shortBio = row[shortBioIdx] || `${name} is an experienced professional mentoring Seekers at Look Forward Foundation.`;
      const summary = row[summaryIdx] || shortBio;

      const rawCompetencies = row[competenciesIdx] || '';
      const coreCompetencies = rawCompetencies ? rawCompetencies.split(/[;|]/).map(s => s.trim()).filter(Boolean) : expertise;

      const rawHighlights = row[experienceHighlightsIdx] || '';
      const experienceHighlights = rawHighlights ? rawHighlights.split(/[;|]/).map(item => {
        const parts = item.split(/[-–|]/).map(p => p.trim());
        return {
          title: parts[0] || 'Leadership Role',
          organization: parts[1] || 'Organization',
          period: parts[2] || 'Present',
          details: parts[3] || parts[0] || 'Key contributor to mentorship programs.'
        };
      }) : [
        {
          title: role,
          organization: 'Look Forward Foundation',
          period: 'Present',
          details: 'Guiding Seekers through structured mentorship sessions.'
        }
      ];

      const rawEducation = row[educationIdx] || '';
      const education = rawEducation ? rawEducation.split(/[;|]/).map(item => {
        const parts = item.split(/[-–|]/).map(p => p.trim());
        return {
          degree: parts[0] || 'Higher Qualification',
          institution: parts[1] || 'Recognized University'
        };
      }) : [{ degree: 'Professional Qualification', institution: 'Recognized Institution' }];

      const mentorshipFocus = row[mentorshipFocusIdx] || 'Career roadmaps, skill preparation, and personal growth guidance.';

      return {
        id: `giver-${index}-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        name,
        role,
        category,
        image,
        experience,
        location,
        expertise,
        shortBio,
        cv: {
          summary,
          coreCompetencies,
          experienceHighlights,
          education,
          mentorshipFocus
        }
      };
    }).filter(g => g.name && g.name.length > 1);

    return givers;
  } catch (error) {
    console.error('Error fetching dynamic Givers Google Sheet feed:', error);
    return [];
  }
}
