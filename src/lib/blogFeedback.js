import ReactGA from 'react-ga4';

const VISITOR_ID_KEY = 'tasksetu_blog_visitor_id';
const REACTIONS_KEY = 'tasksetu_blog_reactions';

export const getApiBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_BASE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/$/, '');

  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return 'http://localhost:5000';
  }

  return 'https://tasksetu.app';
};

const API_BASE_URL = getApiBaseUrl();

const generateVisitorId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `visitor_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
};

export const getOrCreateVisitorId = () => {
  if (typeof window === 'undefined') return 'server';
  try {
    let visitorId = window.localStorage.getItem(VISITOR_ID_KEY);
    if (!visitorId) {
      visitorId = generateVisitorId();
      window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }
    return visitorId;
  } catch {
    return generateVisitorId();
  }
};

export const getAllStoredReactions = () => {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(REACTIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

export const getStoredReaction = (slug) => {
  const all = getAllStoredReactions();
  const entry = all[slug];
  if (!entry) return null;
  if (typeof entry === 'string') return entry === 'like' || entry === 'dislike' ? entry : null;
  return entry.reaction === 'like' || entry.reaction === 'dislike' ? entry.reaction : null;
};

export const setStoredReaction = (slug, reaction) => {
  if (typeof window === 'undefined') return;
  try {
    const all = getAllStoredReactions();
    if (reaction === 'like' || reaction === 'dislike') {
      all[slug] = {
        reaction,
        updatedAt: new Date().toISOString(),
      };
    } else {
      delete all[slug];
    }
    window.localStorage.setItem(REACTIONS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
};

const trackGAFeedback = (slug, title, reaction, previousReaction) => {
  try {
    const action =
      reaction === null
        ? previousReaction === 'like'
          ? 'remove_like'
          : 'remove_dislike'
        : reaction;

    ReactGA.event({
      category: 'Blog Feedback',
      action,
      label: slug,
    });

    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'blog_feedback', {
        blog_slug: slug,
        blog_title: title,
        reaction: action,
        previous_reaction: previousReaction || 'none',
      });
    }
  } catch {
    // Analytics must never interrupt user interaction
  }
};

/**
 * Fetches server-persisted feedback counts and the current visitor's reaction for a blog.
 * Gracefully falls back to localStorage if the backend endpoint is not yet live.
 */
export const fetchBlogFeedback = async (slug) => {
  const visitorId = getOrCreateVisitorId();
  const localReaction = getStoredReaction(slug);

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/blogs/${encodeURIComponent(slug)}/feedback?visitorId=${encodeURIComponent(visitorId)}`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      }
    );

    if (!response.ok) {
      return { userReaction: localReaction, likes: null, dislikes: null, synced: false };
    }

    const data = await response.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return { userReaction: localReaction, likes: null, dislikes: null, synced: false };
    }

    const payload = data.data && typeof data.data === 'object' ? data.data : data;
    const serverReaction =
      payload.userReaction === 'like' || payload.userReaction === 'dislike'
        ? payload.userReaction
        : payload.userReaction === null
          ? null
          : localReaction;

    if (serverReaction !== undefined && serverReaction !== localReaction) {
      setStoredReaction(slug, serverReaction);
    }

    return {
      userReaction: serverReaction ?? null,
      likes: typeof payload.likes === 'number' ? payload.likes : null,
      dislikes: typeof payload.dislikes === 'number' ? payload.dislikes : null,
      synced: true,
    };
  } catch {
    return { userReaction: localReaction, likes: null, dislikes: null, synced: false };
  }
};

/**
 * Records a user's Like / Dislike (or removal when reaction is null) for a blog post.
 * Persists locally per visitor, tracks in GA4/GTM, and POSTs to the backend API.
 */
export const submitBlogFeedback = async ({ slug, title, reaction, previousReaction }) => {
  const visitorId = getOrCreateVisitorId();
  const timestamp = new Date().toISOString();

  setStoredReaction(slug, reaction);
  trackGAFeedback(slug, title, reaction, previousReaction);

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/blogs/${encodeURIComponent(slug)}/feedback`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          visitorId,
          slug,
          title,
          reaction,
          previousReaction: previousReaction || null,
          timestamp,
        }),
      }
    );

    if (!response.ok) {
      return { userReaction: reaction, likes: null, dislikes: null, synced: false };
    }

    const data = await response.json().catch(() => null);
    const payload = data?.data && typeof data.data === 'object' ? data.data : data;

    return {
      userReaction:
        payload?.userReaction === 'like' || payload?.userReaction === 'dislike' || payload?.userReaction === null
          ? payload.userReaction
          : reaction,
      likes: typeof payload?.likes === 'number' ? payload.likes : null,
      dislikes: typeof payload?.dislikes === 'number' ? payload.dislikes : null,
      synced: true,
    };
  } catch {
    return { userReaction: reaction, likes: null, dislikes: null, synced: false };
  }
};
