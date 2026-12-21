import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-20 z-0">
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Title, description, CTA buttons, and Trust points */}
            <div className="lg:col-span-7 space-y-6">
              <h1
                style={{ lineHeight: "1.1" }}
                className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-relaxed text-left"
              >
                Turn scattered work into{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                  clear follow-through.
                </span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed text-left">
                Tasksetu helps individuals, managers, and growing teams capture
                tasks from WhatsApp or web, design visual workflows with Process Builder,
                bundle connected subtasks, manage approvals, and track follow-through effortlessly.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 justify-start">
                <a
                  href="https://tasksetu.app/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  Start free
                </a>
                <Link
                  to="/features"
                  className="inline-flex h-8 px-4 text-xs font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:shadow hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  Explore features
                </Link>
              </div>

              {/* Trust Points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md transition-shadow border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
                  <h3 className="font-outfit text-sm font-bold text-indigo-600 uppercase tracking-wider mb-1.5 text-left">
                    Capture fast
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed text-left">
                    Quick tasks from WhatsApp, meetings, calls, chats, email, or your own
                    thoughts.
                  </p>
                </div>
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md transition-shadow border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
                  <h3 className="font-outfit text-sm font-bold text-indigo-600 uppercase tracking-wider mb-1.5 text-left">
                    Follow up
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed text-left">
                    Due dates, reminders, WhatsApp inquiries, priorities, overdue work, and
                    ownership.
                  </p>
                </div>
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md transition-shadow border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
                  <h3 className="font-outfit text-sm font-bold text-indigo-600 uppercase tracking-wider mb-1.5 text-left">
                    Workflows & Bundles
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed text-left">
                    Process builder, connected task bundles, subtasks, approvals, and
                    reports.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Laptop Preview Mockup */}
            <div className="lg:col-span-5 relative min-h-[400px] flex flex-col justify-start lg:pt-16">
              <div className="bg-slate-900 rounded-sm p-2 shadow-2xl border border-slate-800">
                {/* Browser top bar */}
                <div className="flex items-center gap-1.5 px-3 pb-2 border-b border-slate-800 text-[10px] text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-bold">Dashboard</span>
                </div>
                {/* Screenshot Frame */}
                <div className="relative overflow-hidden rounded-sm bg-slate-950 min-h-[250px]">
                  <img
                    src="/assets/tasksetu-dashboard.png"
                    alt="Tasksetu dashboard showing execution tiles, notifications, and task follow-ups"
                    className="w-full h-auto block"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="hidden absolute inset-0 flex items-center justify-center p-6 text-center bg-slate-900 text-slate-400">
                    <strong className="text-white text-sm">
                      Dashboard Preview
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Work gets lost when follow-ups live everywhere.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Tasks start in emails, calls, chats, meetings, forms, and quick
            verbal commitments. Tasksetu brings those scattered action items
            into one reliable system for ownership, reminders, review, and
            closure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              WhatsApp & emails create tasks
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Important requests arrive in WhatsApp messages and inboxes. Capture them as
              trackable tasks directly via WhatsApp integration or forward instead of letting them slip.
            </p>
          </div>
          <div className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              Calls create promises
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Convert conversations into clear owners, dates, priorities,
              connected subtasks, and reminders before the day moves on.
            </p>
          </div>
          <div className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              Teams need accountability
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Managers need visibility into Process Builder pipelines, connected task bundles,
              overdue items, and approvals without chasing status repeatedly.
            </p>
          </div>
        </div>
      </section>

      {/* Target Audiences */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold mb-4">
              Useful for one person. Powerful when your work becomes a team
              effort.
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Start with your own daily task list. Add structure when work needs
              owners, approvals, forms, reporting, and shared accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-slate-800/50 border border-slate-800 rounded-sm p-8 lg:p-10">
              <h3 className="font-outfit text-2xl font-bold text-indigo-400 mb-4">
                For individuals
              </h3>
              <p className="text-slate-300 text-base mb-3">
                Keep your day visible without juggling notes, chat messages,
                spreadsheets, reminders, and memory.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Capture personal tasks and quick reminders",
                  "Create tasks and query status directly via WhatsApp",
                  "Prioritize what needs attention today",
                  "Break larger goals into connected sub-tasks",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="text-teal-400 font-bold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-800/50 border border-slate-800 rounded-sm p-8 lg:p-10">
              <h3 className="font-outfit text-2xl font-bold text-teal-400 mb-4">
                For managers and teams
              </h3>
              <p className="text-slate-300 text-base mb-3">
                Bring structure to work that needs ownership, review, approvals,
                status visibility, and repeatable processes.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Design standard operating procedures with Process Builder",
                  "Bundle multi-step task types with connected subtasks",
                  "Inquire task status & get alerts straight in WhatsApp",
                  "Assign owners and manage approval-based milestones",
                  "Collect structured info with forms & review live dashboards",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="text-teal-400 font-bold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Outcome Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Not just task storage. A practical follow-through system.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Most tools help you create lists. Tasksetu is built around daily
            execution: capture quickly, organize clearly, follow up on time, and
            review work as it moves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Capture & WhatsApp */}
          <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-indigo-100/80 text-indigo-600 flex items-center justify-center font-bold text-lg mb-4">
                💬
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                WhatsApp & Fast Capture
              </h3>
              <p className="text-slate-600 text-sm">
                Create tasks directly from WhatsApp messages and get live task status inquiries, updates, and reminders in chat.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See WhatsApp & capture features &rarr;
            </Link>
          </div>

          {/* Card 2: Process Builder */}
          <div className="bg-gradient-to-br from-teal-50 to-white border border-teal-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-teal-100/80 text-teal-600 flex items-center justify-center font-bold text-lg mb-4">
                ⎇
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Process Builder & SOPs
              </h3>
              <p className="text-slate-600 text-sm">
                Design standardized, visual workflows with sequential stages,
                automatic transitions, role-based routing, and approval gates.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See Process Builder &rarr;
            </Link>
          </div>

          {/* Card 3: Connected Task Bundler */}
          <div className="bg-gradient-to-br from-amber-50 to-white border border-amber-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-amber-100/80 text-amber-600 flex items-center justify-center font-bold text-lg mb-4">
                ⛓
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Regular Task Bundler
              </h3>
              <p className="text-slate-600 text-sm">
                Bundle different task types into cohesive packages where subtasks
                are connected across stages with dependencies and synced progress.
              </p>
            </div>  
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See Task Bundler features &rarr;
            </Link>
          </div>

          {/* Card 4: Plan and prioritize */}
          <div className="bg-gradient-to-br from-rose-50 to-white border border-rose-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-rose-100/80 text-rose-600 flex items-center justify-center font-bold text-lg mb-4">
                📅
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Plan and prioritize
              </h3>
              <p className="text-slate-600 text-sm">
                Use due dates, priorities, reminders, recurring routines, and
                milestones to stay clear on what matters next.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See planning features &rarr;
            </Link>
          </div>

          {/* Card 5: Collaborate and approve */}
          <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-purple-100/80 text-purple-600 flex items-center justify-center font-bold text-lg mb-4">
                ✔
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Collaborate and approve
              </h3>
              <p className="text-slate-600 text-sm">
                Assign owners, add comments, attach files, manage approvals, and
                keep team responsibilities visible.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See team features &rarr;
            </Link>
          </div>

          {/* Card 6: Inquire, Collect & review */}
          <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-blue-100/80 text-blue-600 flex items-center justify-center font-bold text-lg mb-4">
                ▥
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Inquire, Collect & review
              </h3>
              <p className="text-slate-600 text-sm">
                Inquire task status via WhatsApp, collect structured input with forms,
                and review performance on live dashboards and reports.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See inquiry & review features &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Scattered Tools Comparison */}
      <section className="bg-indigo-950 text-indigo-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Tasksetu instead of scattered tools?
            </h2>
            <p className="text-indigo-300 text-base sm:text-lg">
              People already track work somewhere. The problem is that those
              places rarely create one reliable system for action, ownership,
              reminders, and review.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-indigo-900/30 border border-indigo-800/40 p-8 rounded-sm">
              <h3 className="font-outfit text-lg font-bold text-white mb-3">
                Notes remember. Tasksetu follows up.
              </h3>
              <p className="text-indigo-300 text-sm leading-relaxed">
                Notes are good for writing things down. Tasksetu helps you turn
                those notes into due work, reminders, status, and completion.
              </p>
            </div>
            <div className="bg-indigo-900/30 border border-indigo-800/40 p-8 rounded-sm">
              <h3 className="font-outfit text-lg font-bold text-white mb-3">
                Spreadsheets list work. Tasksetu keeps it moving.
              </h3>
              <p className="text-indigo-300 text-sm leading-relaxed">
                Rows can become stale quickly. Tasksetu gives tasks owners,
                dates, priorities, recurring schedules, and visibility.
              </p>
            </div>
            <div className="bg-indigo-900/30 border border-indigo-800/40 p-8 rounded-sm">
              <h3 className="font-outfit text-lg font-bold text-white mb-3">
                WhatsApp creates tasks. Tasksetu tracks & inquires.
              </h3>
              <p className="text-indigo-300 text-sm leading-relaxed">
                Commitments often start in WhatsApp chats. Tasksetu turns messages into
                actionable tasks and lets you inquire on task status directly in chat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Execution Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            A simple flow for daily focus and long-term follow-through.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Simple enough for personal task tracking, structured enough for
            teams, and clear enough to make follow-through visible.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: 1,
              title: "Capture",
              desc: "Quickly record tasks from WhatsApp messages, meetings, emails, calls, voice notes, or daily thoughts.",
              sub: "Capture work straight from WhatsApp or web the instant it appears.",
            },
            {
              num: 2,
              title: "Structure & Bundle",
              desc: "Build processes with Process Builder, connect subtasks into task bundles, assign owners, due dates, and approvals.",
              sub: "Turn isolated to-dos into connected, multi-stage execution.",
            },
            {
              num: 3,
              title: "Follow through",
              desc: "Get instant WhatsApp task inquiries, reminders, overdue insights, comments, and dashboard status.",
              sub: "Check task status without leaving chat or opening multiple tabs.",
            },
            {
              num: 4,
              title: "Review",
              desc: "Use reports, process audits, forms, and export-ready records to track completion and eliminate bottlenecks.",
              sub: "Build a reliable system of record as work scales.",
            },
          ].map((step) => (
            <div
              key={step.num}
              className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm relative flex flex-col items-center text-center border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-sm bg-indigo-50 text-indigo-600 flex items-center justify-center font-outfit font-black text-xl mb-3">
                {step.num}
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {step.desc}
              </p>
              <small className="text-xs text-slate-400 block mt-auto leading-relaxed">
                {step.sub}
              </small>
            </div>
          ))}
        </div>
      </section>

      {/* Practical Indian Work Scenarios */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Designed for practical Indian work scenarios.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Tasksetu is built for the everyday reality of working
              professionals, managers, small businesses, and growing teams that
              need clarity without unnecessary complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
                WhatsApp task creation & inquiries
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                In India, daily business runs on WhatsApp. Create tasks directly from
                messages and check live task status, due work, and team updates without leaving chat.
              </p>
            </div>
            <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
                Process Builder & task bundles
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Connect multi-step operations—from client onboarding to billing handoffs—with
                standardized processes and interconnected subtasks across task types.
              </p>
            </div>
            <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
                Manager accountability & follow-ups
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Assign owners, manage approvals, track overdue work, and review
                dashboards without endless phone calls or status-chasing meetings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-sm p-8 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <h2 className="font-outfit text-3xl font-bold mb-4 leading-tight">
                Built for dependable everyday work.
              </h2>
              <p className="text-indigo-200 text-sm leading-relaxed">
                Tasksetu is designed for work that needs clarity: private
                personal tasks, team tasks, reminders, approvals, forms,
                exports, roles, notifications, and reviewable history.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Process builder & SOPs",
                  "Connected task bundles",
                  "WhatsApp task & inquiry bot",
                  "Role-based access",
                  "Subtask dependency links",
                  "Notifications & reminders",
                  "Dashboards & reports",
                  "Forms & approvals",
                  "Email & WhatsApp capture",
                  "Export-ready records",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 bg-indigo-900/40 border border-indigo-800/40 p-4 rounded-sm"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-400 flex-shrink-0"></span>
                    <span className="text-sm font-semibold text-indigo-100">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Start with your own task list. Grow into team accountability.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Open Tasksetu to capture your first task, organize your day, and
              add team workflows, approvals, forms, dashboards, and reporting
              whenever your work needs more structure.
            </p>
          </div>
          <div className="flex-shrink-0">
            <a
              href="https://tasksetu.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200"
            >
              Open Tasksetu
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
