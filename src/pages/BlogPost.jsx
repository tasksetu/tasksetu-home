import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import BlogFeedback from '../components/BlogFeedback';

const toSlugId = (text, index) =>
  `section-${index + 1}-${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;

/**
 * Renders inline markdown links like [anchor text](/features) or [anchor text](https://...)
 * cleanly without dangerouslySetInnerHTML.
 */
function renderInlineText(text) {
  if (!text) return null;
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    if (href.startsWith('/')) {
      parts.push(
        <Link
          key={`${href}-${match.index}`}
          to={href}
          className="text-indigo-600 font-medium underline underline-offset-2 decoration-indigo-300 hover:text-teal-600 hover:decoration-teal-400 transition-colors"
        >
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 font-medium underline underline-offset-2 decoration-indigo-300 hover:text-teal-600 hover:decoration-teal-400 transition-colors"
        >
          {label}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

function renderTable(table) {
  if (!table || !table.headers || !table.rows) return null;
  return (
    <div className="pt-2 overflow-x-auto">
      <table className="w-full border-collapse border border-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            {table.headers.map((header) => (
              <th
                key={header}
                className="border border-slate-200 px-3.5 py-2.5 font-outfit font-bold text-slate-900 whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="border border-slate-200 px-3.5 py-2.5 text-slate-600 leading-relaxed"
                >
                  {renderInlineText(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderFigure(img, key) {
  if (!img) return null;
  return (
    <figure key={key} className="pt-4 space-y-2">
      <div className="rounded-sm border border-slate-200 overflow-hidden bg-slate-50 shadow-sm">
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          className="w-full h-auto block"
        />
      </div>
      {img.caption && (
        <figcaption className="text-xs text-slate-500 text-center">
          {img.caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    if (!post) return undefined;

    const prevTitle = document.title;
    document.title = post.seoTitle || `${post.title} | TaskSetu Blog`;

    const descMeta = document.querySelector('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute('content');
    if (descMeta && post.description) {
      descMeta.setAttribute('content', post.description);
    }

    const canonicalUrl = post.canonicalUrl || `https://www.tasksetu.com/blog/${post.slug}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalLink;
    const prevCanonical = canonicalLink?.getAttribute('href');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const imageSection = post.sections?.find((s) => s.image?.src);
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      author: {
        '@type': 'Organization',
        name: post.authorName || 'TaskSetu Editorial Team',
      },
      publisher: {
        '@type': 'Organization',
        name: 'TaskSetu',
        url: 'https://www.tasksetu.com',
      },
      datePublished: post.datePublished || undefined,
      dateModified: post.dateModified || post.datePublished || undefined,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      articleSection: post.category,
      ...(imageSection
        ? { image: `https://www.tasksetu.com${imageSection.image.src}` }
        : {}),
    };

    const articleScript = document.createElement('script');
    articleScript.type = 'application/ld+json';
    articleScript.setAttribute('data-blog-schema', 'article');
    articleScript.textContent = JSON.stringify(articleSchema);
    document.head.appendChild(articleScript);

    let faqScript = null;
    if (post.faqs && post.faqs.length > 0) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      };
      faqScript = document.createElement('script');
      faqScript.type = 'application/ld+json';
      faqScript.setAttribute('data-blog-schema', 'faq');
      faqScript.textContent = JSON.stringify(faqSchema);
      document.head.appendChild(faqScript);
    }

    return () => {
      document.title = prevTitle;
      if (descMeta && prevDesc !== null && prevDesc !== undefined) {
        descMeta.setAttribute('content', prevDesc);
      }
      if (createdCanonical) {
        canonicalLink.remove();
      } else if (prevCanonical) {
        canonicalLink.setAttribute('href', prevCanonical);
      }
      articleScript.remove();
      if (faqScript) faqScript.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-outfit text-3xl font-bold text-slate-900">Article Not Found</h1>
        <p className="text-slate-600">
          Sorry, the blog post you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center justify-center h-9 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const sections = post.sections || [];
  const hasToc = sections.length >= 5;
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.sections && p.sections.length > 0)
    .slice(0, 2);

  return (
    <div className="pb-20">
      {/* Hero / Article Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-12 pb-12 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/blog" className="hover:text-indigo-600 transition-colors">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-indigo-600 truncate max-w-[260px] sm:max-w-md">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
                {post.category}
              </span>
              {post.meta && (
                <span className="text-xs sm:text-sm text-slate-500 font-medium">{post.meta}</span>
              )}
            </div>

            <h1
              style={{ lineHeight: '1.15' }}
              className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950"
            >
              {post.title}
            </h1>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-sm bg-white border border-slate-200/80 text-[11px] font-medium text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Body */}
          <div className={hasToc ? 'lg:col-span-8 space-y-8' : 'lg:col-span-8 lg:col-start-3 space-y-8'}>
            <article className="bg-white border border-slate-200/70 rounded-sm shadow-xs border-l-4 border-l-indigo-600 p-6 sm:p-10 lg:p-12 space-y-10">
              {/* Intro / Lead */}
              {post.leadParagraphs && post.leadParagraphs.length > 0 ? (
                <div className="space-y-4">
                  {post.leadParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'text-base sm:text-lg text-slate-700 leading-relaxed font-medium'
                          : 'text-slate-600 text-base sm:text-[17px] leading-relaxed'
                      }
                    >
                      {renderInlineText(para)}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                  {renderInlineText(post.lead)}
                </p>
              )}

              {/* Sections */}
              {sections.map((section, index) => {
                const sectionId = toSlugId(section.heading, index);
                const paragraphs = section.paragraphs
                  ? section.paragraphs
                  : section.content
                    ? [section.content]
                    : [];

                return (
                  <section
                    key={sectionId}
                    id={sectionId}
                    className="space-y-4 pt-6 border-t border-slate-100 scroll-mt-24"
                  >
                    <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {section.heading}
                    </h2>

                    {paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-slate-600 text-base sm:text-[17px] leading-relaxed"
                      >
                        {renderInlineText(para)}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1 pl-1">
                        {section.bullets.map((item, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-slate-600 text-base leading-relaxed"
                          >
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                            <span>{renderInlineText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.table && renderTable(section.table)}

                    {section.subsections && section.subsections.length > 0 && (
                      <div className="space-y-6 pt-2">
                        {section.subsections.map((sub, subIdx) => (
                          <div key={subIdx} className="space-y-3">
                            <h3 className="font-outfit text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                              {sub.heading}
                            </h3>
                            {sub.paragraphs &&
                              sub.paragraphs.map((para, pIdx) => (
                                <p
                                  key={pIdx}
                                  className="text-slate-600 text-base sm:text-[17px] leading-relaxed"
                                >
                                  {renderInlineText(para)}
                                </p>
                              ))}
                            {sub.bullets && sub.bullets.length > 0 && (
                              <ul className="space-y-2 pt-1 pl-1">
                                {sub.bullets.map((item, bIdx) => (
                                  <li
                                    key={bIdx}
                                    className="flex items-start gap-3 text-slate-600 text-base leading-relaxed"
                                  >
                                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                                    <span>{renderInlineText(item)}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {sub.table && renderTable(sub.table)}
                            {sub.trailingParagraphs &&
                              sub.trailingParagraphs.map((para, pIdx) => (
                                <p
                                  key={pIdx}
                                  className="text-slate-600 text-base sm:text-[17px] leading-relaxed"
                                >
                                  {renderInlineText(para)}
                                </p>
                              ))}
                            {sub.image && renderFigure(sub.image, `sub-img-${subIdx}`)}
                          </div>
                        ))}
                      </div>
                    )}

                    {section.image && renderFigure(section.image, 'section-img')}

                    {section.images &&
                      section.images.map((img, iIdx) => renderFigure(img, `section-img-${iIdx}`))}

                    {section.trailingParagraphs &&
                      section.trailingParagraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-slate-600 text-base sm:text-[17px] leading-relaxed"
                        >
                          {renderInlineText(para)}
                        </p>
                      ))}

                    {section.callout && (
                      <div className="mt-4 bg-gradient-to-br from-indigo-50 to-teal-50/60 border border-indigo-200/70 rounded-sm p-6 space-y-3">
                        <h3 className="font-outfit text-lg font-bold text-indigo-950">
                          {section.callout.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          {section.callout.body}
                        </p>
                        <a
                          href={section.callout.linkHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 px-4 items-center justify-center rounded-sm bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all gap-1.5"
                        >
                          {section.callout.linkLabel} <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    )}
                  </section>
                );
              })}

              {/* FAQs */}
              {post.faqs && post.faqs.length > 0 && (
                <section
                  id="frequently-asked-questions"
                  className="space-y-5 pt-8 border-t border-slate-200 scroll-mt-24"
                >
                  <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {post.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 border border-slate-200/70 rounded-sm p-5 space-y-2"
                      >
                        <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
                          {faq.question}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </article>

            {/* Like / Dislike Feedback Section (captured per blog, per user) */}
            <BlogFeedback slug={post.slug} title={post.title} />

            {/* Author Box */}
            <div className="bg-slate-50 border border-slate-200/70 rounded-sm p-6 sm:p-8 flex gap-4 items-start">
              <div className="w-11 h-11 rounded-sm bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center font-bold font-outfit text-sm flex-shrink-0">
                TS
              </div>
              <div className="space-y-1">
                <h4 className="font-outfit font-bold text-slate-900 text-sm">
                  {post.authorName}
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {post.authorBio}
                </p>
              </div>
            </div>

            {/* CTA Box */}
            <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 text-white rounded-sm p-8 sm:p-10 text-center space-y-5 shadow-lg">
              <h2 className="font-outfit text-xl sm:text-2xl font-bold">
                Bring follow-ups and tasks into one clear system.
              </h2>
              <p className="text-sm text-indigo-200 max-w-xl mx-auto">
                Assign owners, track deadlines, manage recurring work and approve requests without
                constant follow-ups.
              </p>
              <a
                href="https://tasksetu.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 px-6 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-sm transition-all"
              >
                Get started free
              </a>
            </div>
          </div>

          {/* Sticky Sidebar (Table of Contents + Back Link) */}
          {hasToc && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-slate-50 border border-slate-200/80 rounded-sm p-6 space-y-4">
                <h3 className="font-outfit text-xs font-bold uppercase tracking-wider text-slate-900">
                  In this article
                </h3>
                <nav aria-label="Table of contents">
                  <ul className="space-y-2 text-sm">
                    {sections.map((section, idx) => (
                      <li key={section.heading}>
                        <a
                          href={`#${toSlugId(section.heading, idx)}`}
                          className="text-slate-600 hover:text-indigo-600 transition-colors leading-snug block"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                    {post.faqs && post.faqs.length > 0 && (
                      <li>
                        <a
                          href="#frequently-asked-questions"
                          className="text-slate-600 hover:text-indigo-600 transition-colors leading-snug block"
                        >
                          Frequently Asked Questions
                        </a>
                      </li>
                    )}
                  </ul>
                </nav>
                <div className="pt-4 border-t border-slate-200">
                  <Link
                    to="/blog"
                    className="text-xs font-bold text-indigo-600 hover:text-teal-600 transition-colors inline-flex items-center gap-1"
                  >
                    ← Back to all articles
                  </Link>
                </div>
              </div>
            </aside>
          )}
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200/70">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900">
                More from the TaskSetu Blog
              </h2>
              <Link
                to="/blog"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <article
                  key={related.slug}
                  className="bg-white p-6 rounded-sm border border-slate-200/70 border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-colors duration-300 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-slate-50 border border-slate-200/70 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                      {related.category}
                    </span>
                    <h3 className="font-outfit text-lg font-bold text-slate-950 mb-2 leading-snug">
                      <Link
                        to={`/blog/${related.slug}`}
                        className="hover:text-indigo-600 transition-colors"
                      >
                        {related.title}
                      </Link>
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {related.excerpt || related.description}
                    </p>
                  </div>
                  <Link
                    to={`/blog/${related.slug}`}
                    className="text-xs font-bold text-indigo-600 hover:text-teal-600 transition-colors"
                  >
                    Read article →
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
