import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ReactGA from "react-ga4";

const trackCta = (action, label) => {
  ReactGA.event({
    category: "CTA",
    action,
    label,
  });
};

export default function SeoLandingPage({ page }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page.slug]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = page.seoTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute("content");
    if (descMeta) {
      descMeta.setAttribute("content", page.metaDescription);
    }

    const canonicalUrl = `https://www.tasksetu.com${page.canonicalPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalLink;
    const prevCanonical = canonicalLink?.getAttribute("href");
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    const faqScript = document.createElement("script");
    faqScript.type = "application/ld+json";
    faqScript.setAttribute("data-solution-schema", "faq");
    faqScript.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      publisher: {
        "@type": "Organization",
        name: "TaskSetu",
        url: "https://www.tasksetu.com/",
      },
    };

    const pageScript = document.createElement("script");
    pageScript.type = "application/ld+json";
    pageScript.setAttribute("data-solution-schema", "webpage");
    pageScript.textContent = JSON.stringify(webPageSchema);
    document.head.appendChild(pageScript);

    return () => {
      document.title = prevTitle;
      if (descMeta && prevDesc !== null && prevDesc !== undefined) {
        descMeta.setAttribute("content", prevDesc);
      }
      if (createdCanonical) {
        canonicalLink.remove();
      } else if (prevCanonical) {
        canonicalLink.setAttribute("href", prevCanonical);
      }
      faqScript.remove();
      pageScript.remove();
    };
  }, [page]);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-14 pb-20 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-indigo-600">{page.breadcrumbLabel}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="inline-flex items-center px-3 py-1 rounded-sm bg-indigo-50 border border-indigo-100 font-outfit text-xs sm:text-sm font-bold text-indigo-700 tracking-wide">
                {page.eyebrow}
              </p>
              <h1
                style={{ lineHeight: "1.12" }}
                className="font-outfit text-4xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-slate-900 text-left"
              >
                {page.h1Prefix}{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                  {page.h1Accent}
                </span>
              </h1>
              <div className="space-y-4">
                {page.heroParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-lg text-slate-600 leading-relaxed text-left"
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-2 justify-start">
                <a
                  href="https://tasksetu.app/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta("start_free_click", `${page.slug}_hero`)}
                  className="inline-flex h-9 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  {page.heroCtaLabel}
                </a>
                <Link
                  to="/contact"
                  onClick={() => trackCta("book_demo_click", `${page.slug}_hero`)}
                  className="inline-flex h-9 px-5 text-xs font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:shadow hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  Book a Demo
                </Link>
              </div>
            </div>

            {/* Right Column: Dashboard Preview */}
            <div className="lg:col-span-5 relative flex flex-col justify-start lg:pt-6">
              <div className="bg-slate-900 rounded-sm p-2 shadow-2xl border border-slate-800">
                <div className="flex items-center gap-1.5 px-3 pb-2 border-b border-slate-800 text-[10px] text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-bold">Dashboard</span>
                </div>
                <div className="relative overflow-hidden rounded-sm bg-slate-950 min-h-[240px]">
                  <img
                    src="/assets/tasksetu-dashboard.png"
                    alt={page.imageAlt}
                    className="w-full h-auto block"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200/70 rounded-sm p-8 sm:p-10 shadow-sm border-l-4 border-l-indigo-600 space-y-4">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
            {page.overview.heading}
          </h2>
          <div className="space-y-3">
            {page.overview.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-slate-600 text-base leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {page.features.heading}
          </h2>
          {page.features.intro && (
            <p className="text-slate-600 text-base sm:text-lg">
              {page.features.intro}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {page.features.items.map((item, idx) => {
            const accents = [
              "from-indigo-50 to-white border-indigo-100/60",
              "from-teal-50 to-white border-teal-100/60",
              "from-amber-50 to-white border-amber-100/60",
              "from-rose-50 to-white border-rose-100/60",
              "from-purple-50 to-white border-purple-100/60",
              "from-blue-50 to-white border-blue-100/60",
            ];
            return (
              <div
                key={item.title}
                className={`bg-gradient-to-br ${accents[idx % accents.length]} border p-7 rounded-sm shadow-sm hover-lift transition-all duration-300`}
              >
                <div className="w-8 h-8 rounded-sm bg-white border border-slate-200/70 text-indigo-600 flex items-center justify-center font-outfit font-bold text-xs mb-4 shadow-xs">
                  0{idx + 1}
                </div>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Optional Spotlight Section (before How It Works) */}
      {page.spotlightBeforeSteps && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200/70 rounded-sm p-8 sm:p-10 lg:p-12 border-l-4 border-l-teal-500">
            <div className="max-w-3xl space-y-4">
              <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
                {page.spotlightBeforeSteps.heading}
              </h2>
              {page.spotlightBeforeSteps.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-slate-600 text-base leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold mb-4">
              {page.steps.heading}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              {page.steps.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {page.steps.items.map((step, idx) => (
              <div
                key={step.title}
                className="bg-slate-800/60 border border-slate-700/70 rounded-sm p-6 flex flex-col"
              >
                <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-indigo-500 to-teal-400 text-white flex items-center justify-center font-outfit font-black text-base mb-4">
                  {idx + 1}
                </div>
                <h3 className="font-outfit text-base font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              {page.benefits.heading}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {page.benefits.intro}
            </p>
            {page.benefits.closing && (
              <p className="text-slate-700 text-sm font-medium leading-relaxed pt-2">
                {page.benefits.closing}
              </p>
            )}
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {page.benefits.items.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white border border-slate-200/70 border-l-4 border-l-indigo-600 rounded-sm p-5 shadow-xs"
              >
                <h3 className="font-outfit text-sm font-bold text-slate-900 mb-1">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments / Teams Section */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {page.teams.heading}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {page.teams.intro}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              page.teams.items.length >= 5
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2"
            } gap-6`}
          >
            {page.teams.items.map((team) => (
              <div
                key={team.title}
                className="bg-white p-7 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
              >
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                  {team.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {team.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Spotlight Section (after Teams) */}
      {page.spotlightAfterTeams && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-indigo-50/70 to-teal-50/50 border border-indigo-100/70 rounded-sm p-8 sm:p-10 space-y-4">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
              {page.spotlightAfterTeams.heading}
            </h2>
            {page.spotlightAfterTeams.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-slate-600 text-base leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Comparison Table Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {page.comparison.heading}
          </h2>
          <p className="text-slate-600 text-base">
            {page.comparison.intro}
          </p>
        </div>

        <div className="overflow-x-auto bg-white border border-slate-200 rounded-sm shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="py-4 px-5 font-outfit text-sm font-bold w-1/2">
                  {page.comparison.leftHeader}
                </th>
                <th className="py-4 px-5 font-outfit text-sm font-bold w-1/2 bg-indigo-900">
                  {page.comparison.rightHeader}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {page.comparison.rows.map(([left, right], idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 text-sm text-slate-600">{left}</td>
                  <td className="py-3.5 px-5 text-sm font-semibold text-indigo-950 bg-indigo-50/40">
                    <span className="inline-flex items-center gap-2">
                      <span className="text-teal-600 font-bold">✓</span>
                      <span>{right}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {page.comparison.closing && (
          <p className="text-center text-slate-600 text-sm mt-6 max-w-2xl mx-auto leading-relaxed">
            {page.comparison.closing}
          </p>
        )}
      </section>

      {/* Optional Extra Section (e.g. Small Businesses / Growing Teams) */}
      {page.growthSection && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white border border-slate-200/70 rounded-sm p-8 sm:p-10 shadow-sm border-l-4 border-l-indigo-600 space-y-4">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
              {page.growthSection.heading}
            </h2>
            {page.growthSection.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-slate-600 text-base leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-sm p-8 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-outfit text-3xl font-bold leading-tight">
                {page.whyChoose.heading}
              </h2>
              {page.whyChoose.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-indigo-200 text-sm leading-relaxed"
                >
                  {para}
                </p>
              ))}
              {page.whyChoose.closing && (
                <p className="text-indigo-100 text-sm font-medium leading-relaxed pt-1">
                  {page.whyChoose.closing}
                </p>
              )}
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {page.whyChoose.points.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 bg-indigo-900/40 border border-indigo-800/50 p-4 rounded-sm"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400 flex-shrink-0"></span>
                  <span className="text-sm font-semibold text-indigo-100">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Solutions Internal Links */}
      {page.relatedLinks && page.relatedLinks.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-slate-200/70 pt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm font-semibold">
            <span className="text-slate-500">Explore related solutions:</span>
            {page.relatedLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-indigo-600 hover:text-teal-600 transition-colors"
              >
                {link.label} &rarr;
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Quick answers to common questions about {page.breadcrumbLabel.toLowerCase()}.
          </p>
        </div>

        <div className="space-y-4">
          {page.faqs.map((item, idx) => (
            <details
              key={idx}
              className="bg-white border border-slate-200/70 rounded-sm p-5 hover:border-slate-300 transition-colors group cursor-pointer"
            >
              <summary className="font-outfit text-base font-bold text-slate-900 select-none flex items-center justify-between gap-4">
                <h3 className="font-outfit text-base font-bold text-slate-900 m-0">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-slate-400 group-hover:text-slate-600 text-lg flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                >
                  &darr;
                </span>
              </summary>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/50 rounded-sm p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left space-y-3">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
              {page.cta.heading}
            </h2>
            {page.cta.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-slate-600 text-sm leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta("start_free_click", `${page.slug}_footer`)}
              className="inline-flex items-center justify-center h-9 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200"
            >
              {page.cta.buttonLabel}
            </a>
            <Link
              to="/contact"
              onClick={() => trackCta("book_demo_click", `${page.slug}_footer`)}
              className="inline-flex items-center justify-center h-9 px-5 text-xs font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:shadow hover:translate-y-[-1px] transition-all duration-200"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
