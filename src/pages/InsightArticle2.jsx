import React from 'react';
import { Link } from 'react-router-dom';

export default function InsightArticle2() {
  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-12 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-teal-200/20 to-indigo-300/20 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <Link to="/insight/thepsychologyofwork" className="inline-flex items-center text-sm font-bold text-indigo-600 hover:text-teal-600 transition-colors mb-4">
                &larr; Back to The Psychology of Work
              </Link>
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

      {/* Article Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            
            <article className="bg-white p-8 lg:p-12 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 space-y-10">
              
              {/* Article Headline */}
              <div className="space-y-4 pb-6 border-b border-slate-100">
                <h2
                  style={{ lineHeight: "1.2" }}
                  className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-left"
                >
                  The Hardest Part of Work Isn't Doing It.{" "}
                  <span className="text-indigo-600">
                    It's Deciding Where to Begin.
                  </span>
                </h2>
              </div>

              {/* Intro Section */}
              <div className="space-y-4">
                <p className="text-lg text-slate-700 leading-relaxed">
                  You arrive at work with the best intentions.
                </p>
                <div className="pl-4 border-l-2 border-indigo-200 text-slate-600 italic space-y-2">
                  <p>The laptop opens.</p>
                  <p>Your inbox already has unread emails.</p>
                  <p>Teams starts flashing.</p>
                  <p>A colleague asks for a quick update.</p>
                  <p>There are unfinished tasks from yesterday.</p>
                  <p>A meeting begins in 30 minutes.</p>
                </div>
                <p className="text-lg text-slate-700 leading-relaxed pt-2">
                  Nothing unusual has happened. Yet somehow... you already feel behind.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  The strange part is that you haven't actually started working yet. So why does this happen?
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">Productivity Doesn't Begin with Action. It Begins with a Decision.</h3>
                <p className="text-slate-600 leading-relaxed text-base">Most people believe productivity is about motivation.</p>
                <p className="text-slate-600 leading-relaxed text-base italic">"If I'm motivated enough, I'll get more work done."</p>
                <p className="text-slate-600 leading-relaxed text-base">But decades of psychology suggest something different. Before we can complete a task, our brain must answer a much simpler question:</p>
                <p className="text-slate-900 leading-relaxed text-lg font-bold text-center bg-slate-50 py-4 rounded-sm border border-slate-100/50">What should I do first?</p>
                <p className="text-slate-600 leading-relaxed text-base">When the answer is obvious, work starts almost immediately. When the answer isn't obvious, our brain starts comparing.</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1 text-base">
                  <li>Should I reply to the client?</li>
                  <li>Finish yesterday's presentation?</li>
                  <li>Prepare for the meeting?</li>
                  <li>Approve invoices?</li>
                  <li>Call the vendor?</li>
                  <li>Review my team's work?</li>
                </ul>
                <p className="text-slate-600 leading-relaxed text-base font-semibold">Every comparison consumes mental energy. Ironically, the work hasn't started... but your brain already has.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">The Hidden Cost of Too Many Choices</h3>
                <p className="text-slate-600 leading-relaxed text-base">Imagine walking into a restaurant with five dishes. Easy.</p>
                <p className="text-slate-600 leading-relaxed text-base">Now imagine one with 500 dishes. You probably won't order any faster. Psychologists call this <strong className="font-bold text-indigo-900">choice overload</strong>. As the number of options increases, our confidence in choosing one decreases.</p>
                <p className="text-slate-600 leading-relaxed text-base">The same thing happens at work.</p>
                <div className="flex flex-wrap gap-2 py-2">
                  {["Twenty open tasks", "Thirty unread emails", "Five meetings", "Three WhatsApp groups"].map(item => (
                    <span key={item} className="inline-flex px-3 py-1 bg-slate-100 text-slate-600 rounded-sm text-sm font-medium">{item}</span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base">Everything feels important. Nothing feels obvious. The result?</p>
                <p className="text-slate-600 leading-relaxed text-base font-bold text-indigo-900">You delay the first decision. And delaying the first decision often delays the entire day.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">Your Brain Is Carrying Yesterday's Work Too</h3>
                <p className="text-slate-600 leading-relaxed text-base">Have you ever noticed this?</p>
                <div className="pl-4 border-l-2 border-slate-300 text-slate-600 italic space-y-2">
                  <p>You finish dinner.</p>
                  <p>You're watching a movie.</p>
                  <p>Suddenly your brain reminds you: "You still haven't sent that report."</p>
                </div>
                <p className="text-slate-600 leading-relaxed text-base">Even though you're nowhere near your laptop.</p>
                <p className="text-slate-600 leading-relaxed text-base">Psychologists call this the <strong className="font-bold text-indigo-900">Zeigarnik Effect</strong>. Our brain naturally keeps unfinished work active in our memory. It evolved to stop us forgetting important things.</p>
                <p className="text-slate-600 leading-relaxed text-base">But in today's workplace, it creates constant mental background noise. Every unfinished task quietly competes for your attention. That's one reason people often feel mentally exhausted before they've completed much work.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">We're Spending More Time Managing Work Than Doing It</h3>
                <p className="text-slate-600 leading-relaxed text-base">Modern work isn't short of tools. It's full of them.</p>
                <div className="flex flex-wrap gap-2 py-2">
                  {["Email", "Chat", "Meetings", "Documents", "Task lists", "Shared drives", "Calendars"].map(item => (
                    <span key={item} className="inline-flex px-3 py-1 bg-slate-100 text-slate-600 rounded-sm text-sm font-medium">{item}</span>
                  ))}
                </div>
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 text-slate-700 italic">
                  Research from Asana's Anatomy of Work found that knowledge workers spend nearly 60% of their time on "work about work"—searching for information, coordinating with others, switching between applications and deciding priorities—instead of executing meaningful work.
                </div>
                <p className="text-slate-600 leading-relaxed text-base">The same research found employees believe better work processes could give them back almost five hours every week.</p>
                <p className="text-slate-600 leading-relaxed text-base">That's not because people are lazy. It's because every interruption creates another decision. And every decision adds cognitive load.</p>
              </div>
              
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">Why Some People Always Look Organized</h3>
                <p className="text-slate-600 leading-relaxed text-base">Have you noticed that certain people always seem calm? It isn't because they have less work.</p>
                <p className="text-slate-600 leading-relaxed text-base">Most of the time... they've already made the important decisions before the day begins. They know:</p>
                <ul className="space-y-2">
                  {[
                    "what matters today",
                    "what can wait",
                    "what someone else owns",
                    "what deserves immediate attention"
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-slate-700">
                      <span className="text-teal-600 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-slate-600 leading-relaxed text-base">The brain loves certainty. When priorities are obvious, work begins faster. When priorities are hidden, decision-making replaces execution.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">This Is the Idea Behind Tasksetu</h3>
                <p className="text-slate-600 leading-relaxed text-base">While building Tasksetu, one question kept coming back: <strong className="font-bold text-indigo-900">What if a task management system didn't just store work... but reduced the effort of deciding what to do next?</strong></p>
                <p className="text-slate-600 leading-relaxed text-base">That idea shaped many of the decisions behind the product.</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1 text-base">
                  <li>Instead of encouraging users to browse dozens of tasks, the focus is on surfacing what deserves attention today.</li>
                  <li>Instead of making people remember everything... help them remember only what matters now.</li>
                </ul>
                <p className="text-slate-600 leading-relaxed text-base font-semibold">Because productivity tools shouldn't increase mental load. They should reduce it.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">The First Decision Shapes the Rest of the Day</h3>
                <p className="text-slate-600 leading-relaxed text-base">Many people believe productivity begins when we start working. In reality... it begins a few minutes earlier. The moment we decide where to begin.</p>
                <p className="text-slate-600 leading-relaxed text-base">Remove that uncertainty, and work becomes easier. Not because people suddenly become more disciplined. But because their brain no longer has to fight through unnecessary decisions.</p>
                <p className="text-indigo-700 font-bold text-lg text-center bg-indigo-50 py-4 rounded-sm border border-indigo-100/50">And perhaps that's the most overlooked principle of modern productivity. Clarity isn't the reward for being productive. Clarity is what makes productivity possible.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">Final Thoughts</h3>
                <p className="text-slate-600 leading-relaxed text-base">The next time you open your laptop, pause for a moment. Before reading every email or opening every notification, ask yourself one simple question:</p>
                <p className="text-slate-900 leading-relaxed text-lg font-bold italic text-center">"If I complete only one meaningful thing before lunch, what should it be?"</p>
                <p className="text-slate-600 leading-relaxed text-base">Sometimes the difference between a productive day and a frustrating one isn't working harder. It's answering that question early.</p>
              </div>

              <div className="space-y-4 pt-8 border-t border-slate-100 mt-8">
                <h3 className="font-outfit text-xl font-bold text-slate-900">About The Psychology of Work</h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  The Psychology of Work is an editorial series by Tasksetu that explores the behavioral science behind productivity, decision-making, workplace habits, and why people struggle to get work done despite their best intentions.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  Rather than offering quick productivity hacks, the series focuses on understanding how people actually work, and how better systems can reduce mental friction and help individuals and teams perform at their best.
                </p>
              </div>

            </article>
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
