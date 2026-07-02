import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="font-outfit text-3xl font-bold text-slate-900 mb-4">Article Not Found</h2>
        <p className="text-slate-600 mb-3">Sorry, the blog post you are looking for does not exist or has been moved.</p>
        <Link
          to="/blog"
          className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-12">
      {/* Back button */}
      <div>
        <Link to="/blog" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
          &larr; Back to Blog
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 text-center lg:text-left">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/40 text-xs font-bold text-indigo-600 uppercase tracking-wider">
          {post.category}
        </span>
        <h1  className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 leading-relaxed">
          {post.title}
        </h1>
        <div className="text-sm text-slate-400 font-semibold pt-2">
          {post.meta}
        </div>
      </div>

      {/* Lead Paragraph */}
      <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-medium border-l-4 border-indigo-500 pl-4 py-1 italic">
        {post.lead}
      </p>

      {/* Article Sections */}
      <div className="space-y-10 pt-4 border-t border-slate-100">
        {post.sections && post.sections.map((section, index) => (
          <section key={index} className="space-y-3">
            <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {section.heading}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {section.content}
            </p>
          </section>
        ))}
      </div>

      {/* Author Box */}
      <div className="bg-slate-50 border border-slate-200/50 rounded-sm p-6 lg:p-8 flex gap-4 items-start mt-12">
        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold font-outfit text-sm flex-shrink-0">
          {post.authorName.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="space-y-1.5">
          <h4 className="font-bold text-slate-900 text-sm">{post.authorName}</h4>
          <p className="text-slate-500 text-xs leading-relaxed">{post.authorBio}</p>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 text-white rounded-sm p-8 lg:p-10 text-center space-y-6 shadow-lg shadow-slate-100">
        <h2 className="font-outfit text-xl sm:text-2xl font-bold">Bring follow-ups and tasks into one clear system.</h2>
        <a
          href="https://tasksetu.app/register"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-sm transition-all"
        >
          Get started
        </a>
      </div>
    </article>
  );
}
