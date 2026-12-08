import React from 'react';
import { Link } from 'react-router-dom';

export default function Insight() {
  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-12 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-teal-200/20 to-indigo-300/20 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <h1
                style={{ lineHeight: "1.1" }}
                className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-snug text-left"
              >
                The Psychology of{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                  Work
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-slate-800 leading-relaxed font-bold font-outfit text-left">
                Why do we procrastinate? Why do important tasks get forgotten? Why do teams stay busy yet still miss deadlines?
              </p>

              <p className="text-lg text-slate-600 leading-relaxed text-left">
                At Tasksetu, we believe great productivity starts with understanding how people actually work. This collection explores the psychology, behaviors, and everyday challenges behind modern work—helping individuals and teams build better habits, make smarter decisions, and stay in control before work turns into stress.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2 justify-start">
                <span className="inline-flex h-8 px-4 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-sm items-center justify-center shadow-sm">
                  Read.
                </span>
                <span className="inline-flex h-8 px-4 text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 rounded-sm items-center justify-center shadow-sm">
                  Reflect.
                </span>
                <span className="inline-flex h-8 px-4 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-sm items-center justify-center shadow-sm">
                  Improve.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article List Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            
            {/* Article Card 1 */}
            <Link to="/insight/thepsychologyofwork/not-bad-at-managing-work" className="block group">
              <article className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 group-hover:border-l-teal-500 group-hover:shadow-md transition-all duration-300 h-full flex flex-col">
                <div className="space-y-4">
                  <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                    You're Not Bad at Managing Work.{" "}
                    <span className="text-indigo-600 group-hover:text-teal-600 transition-colors">
                      Your Brain Was Never Designed to Remember Everything.
                    </span>
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base line-clamp-3">
                    Walk into any office on a Monday morning and you'll hear the same conversations. "I completely forgot about that." "Sorry, that email got buried." Most people assume these are signs of poor planning or lack of discipline. We don't think that's true...
                  </p>
                  <div className="pt-4 flex items-center text-sm font-bold text-indigo-600 group-hover:text-teal-600 transition-colors">
                    Read article &rarr;
                  </div>
                </div>
              </article>
            </Link>

            {/* Article Card 2 */}
            <Link to="/insight/thepsychologyofwork/deciding-where-to-begin" className="block group">
              <article className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 group-hover:border-l-teal-500 group-hover:shadow-md transition-all duration-300 h-full flex flex-col">
                <div className="space-y-4">
                  <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                    The Hardest Part of Work Isn't Doing It.{" "}
                    <span className="text-indigo-600 group-hover:text-teal-600 transition-colors">
                      It's Deciding Where to Begin.
                    </span>
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base line-clamp-3">
                    You arrive at work with the best intentions. The laptop opens. Your inbox already has unread emails. Teams starts flashing. Nothing unusual has happened. Yet somehow... you already feel behind. The strange part is that you haven't actually started working yet...
                  </p>
                  <div className="pt-4 flex items-center text-sm font-bold text-indigo-600 group-hover:text-teal-600 transition-colors">
                    Read article &rarr;
                  </div>
                </div>
              </article>
            </Link>

            {/* Article Card 3 */}
            <Link to="/insight/thepsychologyofwork/ill-do-it-later" className="block group">
              <article className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 group-hover:border-l-teal-500 group-hover:shadow-md transition-all duration-300 h-full flex flex-col">
                <div className="space-y-4">
                  <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                    The Psychology of{" "}
                    <span className="text-indigo-600 group-hover:text-teal-600 transition-colors">
                      “I’ll Do It Later.”
                    </span>
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base line-clamp-3">
                    “I’ll do it later.” You say it when an email needs a reply. I’ll send the document after lunch. I’ll call the client in an hour. Nothing seems wrong with the decision. But then later becomes tomorrow, tomorrow becomes next week...
                  </p>
                  <div className="pt-4 flex items-center text-sm font-bold text-indigo-600 group-hover:text-teal-600 transition-colors">
                    Read article &rarr;
                  </div>
                </div>
              </article>
            </Link>

            {/* Article Card 4 */}
            <Link to="/insight/thepsychologyofwork/why-we-wait-for-a-follow-up" className="block group">
              <article className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 group-hover:border-l-teal-500 group-hover:shadow-md transition-all duration-300 h-full flex flex-col">
                <div className="space-y-4">
                  <h2 className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Why We Often Wait for a Follow-Up{" "}
                    <span className="text-indigo-600 group-hover:text-teal-600 transition-colors">
                      Before Starting Work
                    </span>
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base line-clamp-3">
                    A message arrives on Monday morning: "Can you share the updated proposal when you get a chance?" You read it and make a mental note. Tuesday passes. Wednesday passes. Then Thursday's follow-up triggers action in twenty minutes...
                  </p>
                  <div className="pt-4 flex items-center text-sm font-bold text-indigo-600 group-hover:text-teal-600 transition-colors">
                    Read article &rarr;
                  </div>
                </div>
              </article>
            </Link>

          </div>
          
          {/* Sidebar / About */}
          <div className="lg:col-span-4 mt-8 lg:mt-0">
            <div className="sticky top-24 bg-slate-50 border border-slate-200 p-6 rounded-sm shadow-sm space-y-4">
              <h3 className="font-outfit text-lg font-bold text-slate-900 uppercase tracking-wider">About The Psychology of Work</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                The Psychology of Work is an editorial series by Tasksetu that explores the behavioral science behind productivity, decision-making, workplace habits, and why people struggle to get work done despite their best intentions.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rather than offering quick productivity hacks, the series focuses on understanding how people actually work, and how better systems can reduce mental friction and help individuals and teams perform at their best.
              </p>
              <div className="pt-4 border-t border-slate-200">
                <Link to="/features" className="text-sm font-bold text-indigo-600 hover:text-teal-600 transition-colors inline-flex items-center gap-1">
                  Explore Tasksetu Features &rarr;
                </Link>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
