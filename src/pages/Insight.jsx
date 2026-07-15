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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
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
            
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-teal-400 rounded-2xl blur-lg opacity-20 -z-10" />
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-100/50">
                <img src="/assets/insightImage.jpeg" alt="Work psychology visualization" className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-10 space-y-4">
            <h2
              style={{ lineHeight: "1.2" }}
              className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-left"
            >
              You're Not Bad at Managing Work.{" "}
              <span className="text-indigo-600">
                Your Brain Was Never Designed to Remember Everything.
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            
            {/* Intro Card with Color Effect */}
            <div className="bg-white p-8 lg:p-10 rounded-sm border border-slate-100 shadow-sm space-y-4 border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <p className="text-lg text-slate-700 leading-relaxed">
                Walk into any office on a Monday morning and you'll hear the same conversations.
              </p>
              <div className="pl-4 border-l-2 border-indigo-200 text-slate-600 italic space-y-2">
                <p>"I completely forgot about that."</p>
                <p>"Sorry, that email got buried."</p>
                <p>"I'll get to it today."</p>
                <p>"Can you remind me again tomorrow?"</p>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed pt-2">
                Most people assume these are signs of poor planning or lack of discipline. We don't think that's true.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                After speaking with professionals across different roles—from individual contributors and managers to business owners—we've noticed something interesting: <strong className="font-bold text-indigo-900">People aren't forgetting work because they don't care. They're forgetting work because modern work has become too fragmented.</strong>
              </p>
            </div>

            {/* Sections Wrapper */}
            <div className="space-y-12">
              
              <div className="space-y-4">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">The Modern Workday Isn't Designed for Focus</h2>
                <p className="text-slate-600 leading-relaxed text-base">Think about how your day usually starts. You open your laptop. Before you've even had your first cup of coffee, your attention is pulled in multiple directions.</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1 text-base">
                  <li>An urgent email arrives.</li>
                  <li>Someone sends a Teams or Slack message.</li>
                  <li>A colleague asks for a quick review.</li>
                  <li>Your calendar reminds you about the first meeting.</li>
                  <li>A customer follows up on an old request.</li>
                </ul>
                <p className="text-slate-600 leading-relaxed text-base">Meanwhile, yesterday's unfinished work is still waiting. So is that document you promised to review. And the approval you've been meaning to send.</p>
                <p className="text-slate-600 leading-relaxed text-base">None of these tasks disappeared. They simply became less visible.</p>
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 text-slate-700 italic">
                  Research supports this experience. Microsoft's 2025 Work Trend Index found that employees are interrupted by meetings, emails, or chat notifications roughly every two minutes, and 80% of workers say they don't have enough time or energy to get their work done.
                </div>
                <p className="text-slate-600 leading-relaxed text-base font-semibold">The result? We spend the day being busy—but not always moving the right work forward.</p>
              </div>

              <div className="space-y-4">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">The Escalation Trap</h2>
                <p className="text-slate-600 leading-relaxed text-base">Many professionals believe they prioritize their work carefully. In reality, most of us prioritize visibility, not importance.</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1 text-base">
                  <li>The customer who calls gets attention.</li>
                  <li>The manager who follows up becomes urgent.</li>
                  <li>The colleague standing at your desk gets an immediate response.</li>
                  <li>The email marked "High Importance" jumps to the top.</li>
                </ul>
                <p className="text-slate-600 leading-relaxed text-base">Meanwhile, the important work that no one is actively chasing quietly slips into tomorrow. Until someone asks, "Any update?"</p>
                <p className="text-slate-600 leading-relaxed text-base">At that moment, yesterday's forgotten task suddenly becomes today's emergency. We've all experienced it. And that's exactly what makes it so difficult to escape.</p>
              </div>

              {/* Card with Color Effect */}
              <div className="bg-white p-8 lg:p-10 rounded-sm border border-slate-100 shadow-sm space-y-4 border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">This Isn't a Discipline Problem</h2>
                <p className="text-slate-600 leading-relaxed text-base">For years, productivity advice has focused on becoming more disciplined. Wake up earlier. Use better to-do lists. Plan your day more effectively. Work harder.</p>
                <p className="text-slate-600 leading-relaxed text-base">While these habits certainly help, they don't address the root cause. The real challenge is that the human brain isn't designed to remember dozens—or even hundreds—of commitments arriving from different channels throughout the day.</p>
                <div className="flex flex-wrap gap-2 py-2">
                  {["Emails", "Meetings", "Chat apps", "Phone calls", "Sticky notes", "Conversations", "Personal reminders"].map(item => (
                    <span key={item} className="inline-flex px-3 py-1 bg-slate-100 text-slate-600 rounded-sm text-sm font-medium">{item}</span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base">Every interruption forces your brain to switch context. According to research highlighted by McKinsey, modern knowledge workers spend an average of just 47 seconds on one screen before shifting attention, and it can take more than 20 minutes to fully regain focus after an interruption.</p>
                <p className="text-slate-600 leading-relaxed text-base font-bold text-indigo-900">This constant switching creates a hidden cost that rarely appears on any project plan.</p>
              </div>

              <div className="space-y-4">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">Invisible Work Creates Invisible Stress</h2>
                <p className="text-slate-600 leading-relaxed text-base">One of the biggest challenges with unfinished work is that it doesn't disappear. It stays in the back of our minds.</p>
                <p className="text-slate-600 leading-relaxed text-base italic pl-4 border-l-2 border-slate-300">Every forgotten follow-up... Every overdue approval... Every email waiting for a response... adds a little more mental weight.</p>
                <p className="text-slate-600 leading-relaxed text-base">Over time, that weight becomes stress. People begin staying late. Checking emails after dinner. Working on weekends. Not because they're unproductive—but because they're trying to catch up with work that quietly accumulated over days or weeks.</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50/60 to-teal-50/40 border border-indigo-100/40 p-8 lg:p-10 rounded-sm space-y-6">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">Imagine Beginning Your Day With Clarity</h2>
                <p className="text-slate-700 leading-relaxed text-base">Now imagine a different start to your morning. Before opening your inbox... Before attending your first meeting... Before someone asks for an update...</p>
                <p className="text-slate-700 font-bold text-base">You already know:</p>
                <ul className="space-y-2">
                  {[
                    "What needs attention today.",
                    "What is overdue.",
                    "Which tasks are becoming risky.",
                    "Which work has been pending for too long.",
                    "What deserves your focus first."
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-slate-700">
                      <span className="text-teal-600 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-slate-700 leading-relaxed text-base">Instead of reacting to the loudest request, you make deliberate decisions. That small shift changes the rest of your day. Because clarity creates confidence. And confidence reduces stress.</p>
              </div>

              <div className="space-y-4">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">Sometimes All We Need Is a Gentle Push</h2>
                <p className="text-slate-600 leading-relaxed text-base">One observation continues to stand out. Most people don't avoid important work because they're lazy. They avoid it because they can't see it.</p>
                <p className="text-slate-600 leading-relaxed text-base">Once important work becomes visible again, taking action becomes much easier. Sometimes the biggest productivity improvement isn't another meeting or another reminder. It's simply having one trusted place that tells you,</p>
                <p className="text-indigo-700 font-bold text-lg text-center bg-indigo-50 py-4 rounded-sm border border-indigo-100/50">"Here's what deserves your attention today."</p>
              </div>

              {/* Card with Color Effect */}
              <div className="bg-white p-8 lg:p-10 rounded-sm border border-slate-100 shadow-sm space-y-4 border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">Why We Built Tasksetu</h2>
                <p className="text-slate-600 leading-relaxed text-base">At Tasksetu, we believe productivity isn't about doing more work. It's about making the right work visible at the right time.</p>
                <p className="text-slate-600 leading-relaxed text-base">That's why Tasksetu is designed to help individuals and teams begin each day with clarity. Instead of depending on memory—or waiting for someone else to follow up—users can quickly understand what's overdue, what's at risk, what's high priority, and what needs attention before it turns into an escalation.</p>
                <p className="text-slate-600 leading-relaxed text-base font-semibold">The goal isn't to remind people that they're busy. The goal is to help them stay ahead.</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h2 className="font-outfit text-2xl font-bold text-slate-900">A Thought to Leave You With</h2>
                <p className="text-slate-600 leading-relaxed text-base">The best professionals aren't the ones who remember everything. They're the ones who create systems that help them focus on what matters most.</p>
                <p className="text-slate-900 leading-relaxed text-lg font-bold">Because the best time to complete a task isn't after someone reminds you. It's before they ever need to.</p>
              </div>

            </div>
          </div>
          
          {/* Sidebar / About */}
          <div className="lg:col-span-4 mt-8 lg:mt-0">
            <div className="sticky top-24 bg-slate-50 border border-slate-200 p-6 rounded-sm shadow-sm space-y-4">
              <h3 className="font-outfit text-lg font-bold text-slate-900 uppercase tracking-wider">About The Psychology of Work</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                This article is part of The Psychology of Work, an editorial series by Tasksetu exploring why modern professionals struggle with work—not because they lack ability, but because today's workplace is filled with constant interruptions, competing priorities, and invisible commitments.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We believe that understanding how people work is the first step toward helping them work better.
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
