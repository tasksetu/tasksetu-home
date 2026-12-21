import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

const DEFAULT_CATEGORY_DESCRIPTIONS = {
  'Team Management':
    'Practical systems for assigning tasks, setting priorities, tracking progress and improving team accountability.',
  'Task Management Basics':
    'Practical guides for organizing daily work without heavy project management.',
  'Follow-up and Accountability':
    'Systems for owners, reminders, follow-through, and team accountability.',
  'Recurring Work and Operations':
    'How to manage repeat work, reviews, checklists, and operational routines.',
  'Approvals, Forms, and Processes':
    'Guides for approvals, internal requests, forms, and structured team processes.',
  'Use-Case Guides':
    'Task tracking ideas for founders, managers, sales, HR, admin, and client teams.',
};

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
  const [selectedCategory, setSelectedCategory] = useState('All');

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
  const categories = ['All', ...new Set(actualPosts.map((p) => p.category))];

  const featuredPost = actualPosts.find((p) => p.featured) || actualPosts[0];

  const filteredPosts =
    selectedCategory === 'All'
      ? actualPosts
      : actualPosts.filter((p) => p.category === selectedCategory);

  const listPosts =
    selectedCategory === 'All' && featuredPost
      ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
      : filteredPosts;

  const categoryCards = categories
    .filter((cat) => cat !== 'All')
    .map((cat) => ({
      title: cat,
      count: actualPosts.filter((p) => p.category === cat).length,
      desc:
        DEFAULT_CATEGORY_DESCRIPTIONS[cat] ||
        'Practical guides to help teams organise work and stay accountable.',
    }));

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
              Actionable articles on task management, progress tracking, follow-ups, approvals,
              recurring workflows and team accountability for growing businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {selectedCategory === 'All' && featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900">
              Featured article
            </h2>
          </div>

          <article className="bg-white rounded-sm border border-slate-200/80 shadow-md shadow-indigo-100/30 overflow-hidden hover-lift border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <div className="p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
                    Featured
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-teal-50 border border-teal-100 text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                  {featuredPost.readTime && (
                    <span className="text-xs font-semibold text-slate-400">
                      {featuredPost.readTime}
                    </span>
                  )}
                </div>

                <h3 className="font-outfit text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 leading-tight">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="hover:text-indigo-600 transition-colors"
                  >
                    {featuredPost.title}
                  </Link>
                </h3>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                  {featuredPost.excerpt || featuredPost.description}
                </p>

                {featuredPost.tags && featuredPost.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {featuredPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-sm bg-slate-50 border border-slate-200/70 text-[11px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="inline-flex h-10 px-5 items-center justify-center rounded-sm bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-all gap-2"
                  >
                    Read full article <span aria-hidden="true">→</span>
                  </Link>
                  <span className="text-xs font-semibold text-slate-400">
                    {featuredPost.authorName} · {formatPostDate(featuredPost)}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 bg-gradient-to-br from-indigo-50/80 to-teal-50/60 border border-indigo-100/70 rounded-sm p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Inside this guide
                </p>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {featuredPost.sections.slice(0, 5).map((section) => (
                    <li key={section.heading} className="flex items-start gap-2.5">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                      <span className="leading-snug">{section.heading}</span>
                    </li>
                  ))}
                  {featuredPost.sections.length > 5 && (
                    <li className="text-xs font-semibold text-indigo-600 pl-4">
                      + {featuredPost.sections.length - 5} more sections &amp; FAQs
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Browse by topic */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-left">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Browse by topic
          </h2>
          <p className="text-slate-500 text-sm">Select a category below to filter articles</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {categoryCards.map((card) => {
            const isSelected = selectedCategory === card.title;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setSelectedCategory(isSelected ? 'All' : card.title)}
                className={`p-5 rounded-sm border text-left flex flex-col justify-between hover-lift shadow-xs transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                    : 'border-slate-200/70 bg-white hover:border-indigo-200'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600/80 block mb-2">
                    {card.count} {card.count === 1 ? 'article' : 'articles'}
                  </span>
                  <h3 className="font-outfit text-sm font-bold text-slate-900 mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{card.desc}</p>
                </div>
                <span className="text-xs font-bold text-indigo-600 mt-4 block">
                  {isSelected ? 'Showing posts ×' : 'View posts →'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 border-y border-slate-100 py-4">
          <span className="text-xs font-bold text-slate-500 mr-2">Topics:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
              {selectedCategory === 'All' ? 'More articles' : selectedCategory}
            </h2>
            <p className="text-slate-500 text-sm">
              Showing {listPosts.length} {listPosts.length === 1 ? 'article' : 'articles'}
            </p>
          </div>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer self-start sm:self-auto"
            >
              Show all articles
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {listPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white p-7 rounded-sm border border-slate-200/70 hover-lift shadow-xs flex flex-col justify-between border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-slate-50 border border-slate-200/70 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    {post.category}
                  </span>
                  {post.readTime && (
                    <span className="text-[11px] font-medium text-slate-400">
                      {post.readTime}
                    </span>
                  )}
                </div>
                <h3 className="font-outfit text-xl font-bold text-slate-950 mb-3 leading-snug hover:text-indigo-600 transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  {post.excerpt || post.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-400 font-semibold">
                  {formatPostDate(post)}
                </span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-sm font-bold text-indigo-600 hover:text-teal-600 transition-colors"
                >
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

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
