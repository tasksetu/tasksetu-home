import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Unique categories (excluding category listing pages like "approvals-forms-processes")
  const actualPosts = blogPosts.filter(p => p.sections && p.sections.length > 0);
  
  const categories = ['All', ...new Set(actualPosts.map(p => p.category))];

  const filteredPosts = selectedCategory === 'All'
    ? actualPosts
    : actualPosts.filter(p => p.category === selectedCategory);

  // Category static info from original blog.html
  const categoryCards = [
    { title: 'Task Management Basics', desc: 'Practical guides for organizing daily work without heavy project management.' },
    { title: 'Follow-up and Accountability', desc: 'Systems for owners, reminders, follow-through, and team accountability.' },
    { title: 'Recurring Work and Operations', desc: 'How to manage repeat work, reviews, checklists, and operational routines.' },
    { title: 'Approvals, Forms, and Processes', desc: 'Guides for approvals, internal requests, forms, and structured team processes.' },
    { title: 'Use-Case Guides', desc: 'Task tracking ideas for founders, managers, sales, HR, admin, and client teams.' }
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-20 z-0">
      {/* Background Blur Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      {/* Background Blur Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left max-w-3xl">
          <p className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/40 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-4">
            TaskSetu Blog
          </p>
          <h1  className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-3">
            Practical guides for task management, follow-ups, approvals, forms, and team execution.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Written by the TaskSetu Team for founders, managers, operators, and professionals who want a clearer way to keep work moving.
          </p>
        </div>
      </section>

      {/* Category List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:text-left">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Browse by topic</h2>
          <p className="text-slate-500 text-sm">Select a category below to filter articles</p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12">
          {categoryCards.map((card) => {
            const isSelected = selectedCategory === card.title;
            return (
              <button
                key={card.title}
                onClick={() => setSelectedCategory(isSelected ? 'All' : card.title)}
                className={`p-6 rounded-sm border text-left flex flex-col justify-between hover-lift shadow-xs transition-all ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600'
                    : 'border-slate-100 bg-white hover:border-indigo-100'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600/80 block mb-2">Category</span>
                  <h3 className="font-outfit text-sm font-bold text-slate-900 mb-2 leading-snug">{card.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{card.desc}</p>
                </div>
                <span className="text-xs font-bold text-indigo-600 mt-4 block">
                  {isSelected ? 'Showing posts ×' : 'View posts &rarr;'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-b border-slate-100 py-4 mb-10">
          <span className="text-xs font-bold text-slate-500 mr-2">Filter pills:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Recommended Reads */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:text-left">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Recommended reads</h2>
          <p className="text-slate-500 text-sm">Showing {filteredPosts.length} articles</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm flex flex-col justify-between border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200/60 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-4">
                  {post.category}
                </span>
                <h3 className="font-outfit text-xl font-bold text-slate-950 mb-3 leading-snug hover:text-indigo-600 transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">{post.description}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="text-xs text-slate-400 font-semibold">{post.meta.split('·')[1]?.trim() || 'May 2026'}</span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-sm font-bold text-indigo-600 hover:text-indigo-700"
                >
                  Read article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
