import React, { useEffect, useState } from 'react';
import {
  fetchBlogFeedback,
  getStoredReaction,
  submitBlogFeedback,
} from '../lib/blogFeedback';

function ThumbsUpIcon({ filled }) {
  return (
    <svg
      className="w-4 h-4 flex-shrink-0"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 1.5 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  );
}

function ThumbsDownIcon({ filled }) {
  return (
    <svg
      className="w-4 h-4 flex-shrink-0"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 1.5 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 14V2" />
      <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
    </svg>
  );
}

export default function BlogFeedback({ slug, title }) {
  const [reaction, setReaction] = useState(() => getStoredReaction(slug));
  const [counts, setCounts] = useState({ likes: null, dislikes: null });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    let active = true;
    const localReaction = getStoredReaction(slug);
    setReaction(localReaction);
    setCounts({ likes: null, dislikes: null });
    setFeedbackMessage('');

    fetchBlogFeedback(slug).then((result) => {
      if (!active) return;
      setReaction(result.userReaction);
      if (result.likes !== null || result.dislikes !== null) {
        setCounts({ likes: result.likes, dislikes: result.dislikes });
      }
    });

    return () => {
      active = false;
    };
  }, [slug]);

  const handleVote = async (nextType) => {
    if (isSubmitting) return;

    const previousReaction = reaction;
    const nextReaction = previousReaction === nextType ? null : nextType;

    // Optimistic UI update
    setReaction(nextReaction);
    setCounts((prev) => {
      if (prev.likes === null && prev.dislikes === null) return prev;
      let likes = prev.likes ?? 0;
      let dislikes = prev.dislikes ?? 0;
      if (previousReaction === 'like') likes = Math.max(0, likes - 1);
      if (previousReaction === 'dislike') dislikes = Math.max(0, dislikes - 1);
      if (nextReaction === 'like') likes += 1;
      if (nextReaction === 'dislike') dislikes += 1;
      return { likes, dislikes };
    });

    setFeedbackMessage(
      nextReaction === 'like'
        ? 'Thanks for the feedback! Glad you found this helpful.'
        : nextReaction === 'dislike'
          ? 'Thanks for letting us know. We will keep improving our guides.'
          : 'Your feedback has been removed.'
    );

    setIsSubmitting(true);
    try {
      const result = await submitBlogFeedback({
        slug,
        title,
        reaction: nextReaction,
        previousReaction,
      });
      if (result.likes !== null || result.dislikes !== null) {
        setCounts({ likes: result.likes, dislikes: result.dislikes });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayLikes = counts.likes !== null ? counts.likes : reaction === 'like' ? 1 : 0;
  const displayDislikes =
    counts.dislikes !== null ? counts.dislikes : reaction === 'dislike' ? 1 : 0;

  return (
    <section
      aria-label="Article feedback"
      className="bg-white border border-slate-200/80 rounded-sm p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="space-y-1">
          <h3 className="font-outfit text-lg font-bold text-slate-900">
            Was this article helpful?
          </h3>
          <p className="text-sm text-slate-500">
            Share a quick rating so we know what guides help your team most.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={() => handleVote('like')}
            disabled={isSubmitting}
            aria-pressed={reaction === 'like'}
            aria-label={`Like this article (${displayLikes})`}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-sm text-sm font-semibold border transition-all cursor-pointer disabled:opacity-70 ${
              reaction === 'like'
                ? 'bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-100'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50/50'
            }`}
          >
            <ThumbsUpIcon filled={reaction === 'like'} />
            <span>Like</span>
            <span
              className={`text-xs font-bold px-1.5 py-0.5 rounded-sm tabular-nums ${
                reaction === 'like'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/70 text-slate-600'
              }`}
            >
              {displayLikes}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleVote('dislike')}
            disabled={isSubmitting}
            aria-pressed={reaction === 'dislike'}
            aria-label={`Dislike this article (${displayDislikes})`}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-sm text-sm font-semibold border transition-all cursor-pointer disabled:opacity-70 ${
              reaction === 'dislike'
                ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-100'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-400 hover:text-rose-700 hover:bg-rose-50/50'
            }`}
          >
            <ThumbsDownIcon filled={reaction === 'dislike'} />
            <span>Dislike</span>
            <span
              className={`text-xs font-bold px-1.5 py-0.5 rounded-sm tabular-nums ${
                reaction === 'dislike'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/70 text-slate-600'
              }`}
            >
              {displayDislikes}
            </span>
          </button>
        </div>
      </div>

      {feedbackMessage && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-4 pt-4 border-t border-slate-100 text-xs font-semibold ${
            reaction === 'like'
              ? 'text-teal-700'
              : reaction === 'dislike'
                ? 'text-rose-700'
                : 'text-slate-500'
          }`}
        >
          {feedbackMessage}
        </p>
      )}
    </section>
  );
}
