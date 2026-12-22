import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

const formatPostDate = (post) => {
  if (post.datePublished) {
    const parsed = new Date(`${post.datePublished}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    }
  }
  return post.meta?.split('·')[1]?.trim() || 'May 2026';
};

export default function Blog() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'TaskSetu Blog | Task Management, Tracking & Team Productivity Guides';

    const descMeta = document.querySelector('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute('content');
    if (descMeta) {
      descMeta.setAttribute(
        'content',
        'Practical guides on team task management, progress tracking, follow-ups, approvals, recurring workflows and accountability from the TaskSetu team.'
      );
    }

    return () => {
      document.title = prevTitle;
      if (descMeta && prevDesc !== null && prevDesc !== undefined) {
        descMeta.setAttribute('content', prevDesc);
      }
    };
  }, []);

  // Only show full articles (exclude empty category index entries)
  const actualPosts = blogPosts.filter((p) => p.sections && p.sections.length > 0);
  const featuredPosts = actualPosts.filter((p) => p.featured);
  const postsToShow = featuredPosts.length > 0 ? featuredPosts : actualPosts.slice(0, 1);

  return (
    <div className="space-y-14 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-16 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tr from-teal-200/20 to-indigo-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/90 border border-indigo-100 text-xs font-semibold text-indigo-700 shadow-xs mb-5">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              TaskSetu Blog
            </span>
            <h1
              style={{ lineHeight: '1.1' }}
              className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-4"
            >
              Practical guides for{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                managing work and teams.
              </span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Actionable blog articles on task management, progress tracking, follow-ups, approvals,
              recurring workflows and team accountability for growing businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {postsToShow.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900">
              {postsToShow.length === 1 ? 'Featured article' : 'Featured articles'}
            </h2>
          </div>

          <div className="space-y-4">
            {postsToShow.map((featuredPost) => (
              <article
                key={featuredPost.slug}
                className="bg-white rounded-sm border border-slate-200/80 shadow-md shadow-indigo-100/30 overflow-hidden border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-colors duration-300"
              >
                <div className="px-4 py-3 sm:px-5 sm:py-3.5 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-outfit text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="hover:text-indigo-600 transition-colors"
                      >
                        {featuredPost.title}
                      </Link>
                    </h3>
                    {featuredPost.readTime && (
                      <span className="text-[11px] font-semibold text-slate-400 flex-shrink-0">
                        {featuredPost.readTime}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {featuredPost.tags && featuredPost.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {featuredPost.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-sm bg-slate-50 border border-slate-200/70 text-[10px] font-medium text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-semibold text-slate-400">
                        {featuredPost.authorName} · {formatPostDate(featuredPost)}
                      </span>
                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="inline-flex h-7 px-3.5 items-center justify-center rounded-sm bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold shadow-sm transition-all gap-1"
                      >
                        Read full article <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 text-white rounded-sm p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-lg">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold">
              Turn scattered follow-ups into one organised workspace.
            </h2>
            <p className="text-indigo-200 text-sm sm:text-base">
              Assign tasks with clear owners, track progress, automate recurring work and coordinate
              approvals with TaskSetu.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 px-6 items-center justify-center rounded-sm bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold transition-all"
            >
              Get started free
            </a>
            <Link
              to="/features"
              className="inline-flex h-10 px-5 items-center justify-center rounded-sm border border-indigo-400/50 text-white hover:bg-white/10 text-xs font-bold transition-all"
            >
              Explore features
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
