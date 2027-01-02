import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ReactGA from "react-ga4";

const HOME_FAQS = [
  {
    q: "What is task management software?",
    a: "Task management software helps individuals and teams organise work, create and assign tasks, set priorities and deadlines, track progress, and manage follow-ups. It provides a central place to see what needs to be done, who is responsible, and what is pending.",
  },
  {
    q: "What is Tasksetu?",
    a: "Tasksetu is a task management and workflow platform that helps individuals, managers, and growing teams organise daily work. It supports task creation, assignment, recurring tasks, WhatsApp task capture and inquiries, connected subtasks, approvals, Process Builder, dashboards, and reports.",
  },
  {
    q: "Can Tasksetu be used by small businesses?",
    a: "Yes. Tasksetu can help small businesses organise daily activities, assign responsibilities, track pending work, manage recurring tasks, and establish repeatable business processes. Teams can start with basic task tracking and introduce more structured workflows as their needs grow.",
  },
  {
    q: "Can I use Tasksetu for personal task management as well as team management?",
    a: "Yes. Individuals can use Tasksetu to organise personal tasks, priorities, and reminders. Organisations can use it to assign work across teams, manage approvals, create repeatable processes, and review progress through dashboards and reports.",
  },
  {
    q: "Can I create tasks through WhatsApp in Tasksetu?",
    a: "Yes. After verifying their WhatsApp number in Tasksetu, users can create tasks through WhatsApp and use the integration for task inquiries and quick updates.",
  },
  {
    q: "What is Process Builder in Tasksetu?",
    a: "Process Builder helps users create repeatable business processes by connecting tasks, milestones, approvals, and email steps into a structured workflow. A process can be created once and initiated whenever it is needed.",
  },
  {
    q: "Can Tasksetu track recurring tasks and follow-ups?",
    a: "Yes. Tasksetu supports recurring tasks, due dates, priorities, reminders, and task tracking to help individuals and teams manage regular activities and follow-ups.",
  },
  {
    q: "Does Tasksetu provide dashboards and reports?",
    a: "Yes. Tasksetu provides dashboards and reports that help users review task progress and give managers visibility into work across their teams.",
  },
];

const HERO_VIDEO_SRC = "/assets/Task-Setu-Task-Management.mp4";
const HERO_VIDEO_POSTER = "/assets/tasksetu-dashboard.png";

const trackCta = (action, label) => {
  ReactGA.event({
    category: "CTA",
    action,
    label,
  });
};

export default function Home() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [playVideo, setPlayVideo] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-home-schema", "faq");
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-20 z-0">
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="inline-flex items-center px-3 py-1 rounded-sm bg-indigo-50 border border-indigo-100 font-outfit text-xs sm:text-sm font-bold text-indigo-700 tracking-wide text-left">
              Turn scattered work into clear follow-through.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: H1, description, and CTA buttons */}
            <div className="lg:col-span-6 space-y-6">
              <h1
                style={{ lineHeight: "1.1" }}
                className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-relaxed text-left"
              >
                Task Management Software for{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                  Growing Businesses
                </span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed text-left">
                Tasksetu helps individuals, managers, and growing teams bring
                daily work together in one organised place. Capture tasks from
                WhatsApp or the web, assign responsibilities, set priorities and
                deadlines, design visual workflows with Process Builder, manage
                approvals, and track work progress without losing sight of what
                needs to get done.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 justify-start">
                <a
                  href="https://tasksetu.app/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta("start_free_click", "home_hero")}
                  className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  Start Free
                </a>
                <Link
                  to="/contact"
                  onClick={() => trackCta("book_demo_click", "home_hero")}
                  className="inline-flex h-8 px-4 text-xs font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:shadow hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  Book a Demo
                </Link>
              </div>
            </div>

            {/* Right Column: Laptop Preview Mockup */}
            <div className="lg:col-span-6 relative">
              <div className="bg-slate-900 rounded-sm p-2 shadow-2xl border border-slate-800">
                {/* Browser top bar */}
                <div className="flex items-center gap-1.5 px-3 pb-2 border-b border-slate-800 text-[10px] text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-bold">Dashboard</span>
                </div>
                {/* Video Frame */}
                <div className="relative overflow-hidden rounded-sm bg-slate-950 aspect-video">
                  <img
                    src={HERO_VIDEO_POSTER}
                    alt="Tasksetu dashboard showing execution tiles, notifications, and task follow-ups"
                    className="w-full h-full object-contain block"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  {!videoFailed && playVideo && (
                    <video
                      src={HERO_VIDEO_SRC}
                      poster={HERO_VIDEO_POSTER}
                      aria-label="Tasksetu dashboard and task management preview video"
                      className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ease-out ${
                        isVideoLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onLoadedData={() => setIsVideoLoaded(true)}
                      onCanPlay={() => setIsVideoLoaded(true)}
                      onError={() => setVideoFailed(true)}
                    />
                  )}
                  {!videoFailed && !playVideo && (
                    <button
                      type="button"
                      onClick={() => {
                        trackCta("hero_video_play", "home_hero");
                        setPlayVideo(true);
                      }}
                      aria-label="Play Tasksetu dashboard video"
                      className="absolute inset-0 flex items-center justify-center bg-slate-950/35 hover:bg-slate-950/45 transition-colors cursor-pointer group"
                    >
                      <span className="w-14 h-14 rounded-full bg-indigo-600/95 group-hover:bg-indigo-600 group-hover:scale-105 text-white flex items-center justify-center shadow-xl transition-all duration-200">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-6 h-6 ml-0.5"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Trust Points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10">
            <div className="bg-white/80 backdrop-blur-md px-4 py-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h2 className="font-outfit text-xs font-bold text-indigo-600 uppercase tracking-wide leading-5 mb-1.5 text-left">
                Capture Fast
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed text-left">
                Create tasks from WhatsApp, meetings, calls, emails, chats,
                or your own thoughts.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-md px-4 py-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h2 className="font-outfit text-xs font-bold text-indigo-600 uppercase tracking-wide leading-5 mb-1.5 text-left">
                Follow Up
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed text-left">
                Manage due dates, reminders, priorities, overdue work, and
                task ownership.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-md px-4 py-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h2 className="font-outfit text-xs font-bold text-indigo-600 uppercase tracking-wide leading-5 mb-1.5 text-left">
                Workflows & Bundles
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed text-left">
                Build repeatable processes, connect subtasks, manage
                approvals, and review progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900">
            Work gets lost when follow-ups live everywhere.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Tasks often begin in emails, calls, chats, meetings, forms, and
            quick verbal commitments. When work is scattered across different
            places, it becomes difficult to remember what needs to be done, who
            is responsible, and what is still pending.
          </p>
          <p className="text-slate-600 text-base sm:text-lg">
            Tasksetu brings these scattered action items into one reliable task
            management system, helping individuals and teams manage ownership,
            reminders, progress, and closure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              WhatsApp & Emails Create Tasks
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Important requests often arrive through WhatsApp messages and
              email inboxes. Capture them as trackable tasks through Tasksetu's
              WhatsApp integration or by forwarding emails, instead of letting
              important work slip through.
            </p>
          </div>
          <div className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              Calls Create Promises
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Turn conversations and commitments into clear tasks with assigned
              owners, due dates, priorities, connected subtasks, and reminders.
            </p>
          </div>
          <div className="bg-white p-8 rounded-sm border border-slate-100 hover-lift shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
              Teams Need Accountability
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Managers need visibility into workflows, connected task bundles,
              overdue items, and approvals without repeatedly chasing team
              members for updates.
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
              Tasksetu is a task management app for both personal productivity
              and team execution. Start by organising your own daily tasks. As
              work grows, bring in team members, assign responsibilities, manage
              approvals, collect information, and build repeatable processes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-slate-800/50 border border-slate-800 rounded-sm p-8 lg:p-10">
              <h3 className="font-outfit text-2xl font-bold text-indigo-400 mb-4">
                For Individuals
              </h3>
              <p className="text-slate-300 text-base mb-3">
                Keep your day visible without juggling notes, chat messages,
                spreadsheets, reminders, and memory.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Capture personal tasks and quick reminders.",
                  "Create tasks and inquire about task status directly through WhatsApp.",
                  "Prioritise what needs attention today.",
                  "Break larger goals into connected subtasks.",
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
                For Managers and Teams
              </h3>
              <p className="text-slate-300 text-base mb-3">
                Bring structure to work that needs ownership, review, approvals,
                status visibility, and repeatable processes.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Design standard operating procedures using Process Builder.",
                  "Bundle multi-step task types with connected subtasks.",
                  "Inquire about task status and receive alerts through WhatsApp.",
                  "Assign owners and manage approval-based milestones.",
                  "Collect structured information through forms and review dashboards.",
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
            Most task management tools help you create lists. Tasksetu focuses
            on what happens after a task is created: capturing work quickly,
            organising it clearly, assigning responsibility, following up on
            time, and reviewing progress.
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
                Create tasks directly from WhatsApp messages and use WhatsApp to
                inquire about task status, receive updates, and stay informed
                about reminders. You can also capture work through the web
                application and email.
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
                Design standardised visual workflows for repeatable business
                processes. Create processes with multiple stages, tasks,
                milestones, role-based routing, and internal or external approval
                steps. Set up a process once and initiate it whenever required.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See Process Builder &rarr;
            </Link>
          </div>

          {/* Card 3: Connected Task Bundles */}
          <div className="bg-gradient-to-br from-amber-50 to-white border border-amber-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-amber-100/80 text-amber-600 flex items-center justify-center font-bold text-lg mb-4">
                ⛓
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Connected Task Bundles
              </h3>
              <p className="text-slate-600 text-sm">
                Bring different task types together into organised task bundles.
                Connect subtasks across stages, define dependencies, and keep
                related work linked so that progress can be followed as a
                complete activity.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See Connected Task Bundles &rarr;
            </Link>
          </div>

          {/* Card 4: Plan and Prioritise */}
          <div className="bg-gradient-to-br from-rose-50 to-white border border-rose-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-rose-100/80 text-rose-600 flex items-center justify-center font-bold text-lg mb-4">
                📅
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Plan and Prioritise
              </h3>
              <p className="text-slate-600 text-sm">
                Organise work using due dates, priorities, reminders, recurring
                tasks, and milestones. Help individuals and teams understand
                what needs attention and when.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See planning features &rarr;
            </Link>
          </div>

          {/* Card 5: Collaborate and Approve */}
          <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-purple-100/80 text-purple-600 flex items-center justify-center font-bold text-lg mb-4">
                ✔
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Collaborate and Approve
              </h3>
              <p className="text-slate-600 text-sm">
                Assign tasks to team members, add comments, attach files, manage
                approvals, and keep responsibilities visible throughout
                execution.
              </p>
            </div>
            <Link
              to="/features"
              className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              See team features &rarr;
            </Link>
          </div>

          {/* Card 6: Inquire, Collect & Review */}
          <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100/50 p-8 rounded-sm flex flex-col justify-between hover-lift shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-sm bg-blue-100/80 text-blue-600 flex items-center justify-center font-bold text-lg mb-4">
                ▥
              </div>
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-2">
                Inquire, Collect & Review
              </h3>
              <p className="text-slate-600 text-sm">
                Inquire about task status through WhatsApp, collect structured
                information using forms, and review work through dashboards and
                reports.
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
                Notes are useful for writing things down. Tasksetu helps turn
                those notes and action items into tasks with due dates,
                reminders, status tracking, and completion visibility.
              </p>
            </div>
            <div className="bg-indigo-900/30 border border-indigo-800/40 p-8 rounded-sm">
              <h3 className="font-outfit text-lg font-bold text-white mb-3">
                Spreadsheets list work. Tasksetu keeps it moving.
              </h3>
              <p className="text-indigo-300 text-sm leading-relaxed">
                Spreadsheets can list activities, but keeping them updated and
                following up manually can become difficult. Tasksetu helps
                assign owners, set dates and priorities, manage recurring work,
                and track progress.
              </p>
            </div>
            <div className="bg-indigo-900/30 border border-indigo-800/40 p-8 rounded-sm">
              <h3 className="font-outfit text-lg font-bold text-white mb-3">
                WhatsApp starts conversations. Tasksetu tracks the work.
              </h3>
              <p className="text-indigo-300 text-sm leading-relaxed">
                Many business commitments begin in WhatsApp chats. Tasksetu
                helps turn messages into actionable tasks and lets users inquire
                about task status directly through WhatsApp.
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
            Tasksetu makes personal task tracking simple and gives teams the
            structure they need as work becomes more complex. Capture work,
            organise it, follow through, and review progress in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: 1,
              title: "Capture",
              desc: "Quickly record tasks from WhatsApp messages, meetings, emails, calls, voice notes, or daily thoughts.",
              sub: "Capture work directly through WhatsApp or the web application when it comes up.",
            },
            {
              num: 2,
              title: "Structure & Bundle",
              desc: "Use Process Builder to create repeatable processes. Connect subtasks into task bundles, assign owners, set due dates, and include approval steps where required.",
              sub: "Turn isolated to-dos into connected, multi-stage execution.",
            },
            {
              num: 3,
              title: "Follow Through",
              desc: "Use reminders, WhatsApp task inquiries, overdue insights, comments, and dashboards to stay on top of work.",
              sub: "Check task status and follow up without relying on scattered conversations or multiple spreadsheets.",
            },
            {
              num: 4,
              title: "Review",
              desc: "Use reports, process records, forms, and export-ready information to review completion and identify bottlenecks.",
              sub: "Build a clearer picture of how work is progressing across individuals and teams.",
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

      {/* Indian Business Use Cases */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Task and Workflow Management Built for the Way Indian Businesses
              Work
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              From daily WhatsApp conversations to multi-step business
              operations, Indian professionals and growing businesses need a
              practical way to keep work organised. Tasksetu helps individuals,
              managers, and teams bring tasks, follow-ups, and repeatable
              processes together without unnecessary complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
                WhatsApp Task Creation & Inquiries
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                WhatsApp is an important part of everyday business communication
                in India. Tasksetu helps users create tasks directly from
                WhatsApp messages and inquire about task status, pending work,
                and updates through chat.
              </p>
            </div>
            <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
                Process Builder & Task Bundles
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Many business activities involve multiple people, steps, and
                approvals. Use Process Builder and connected task bundles to
                structure activities such as client onboarding, internal
                operations, project execution, and billing handoffs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-lg font-bold text-slate-900 mb-3">
                Manager Accountability & Follow-ups
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Assign responsibilities, manage approvals, track overdue work,
                and review team progress through dashboards. Reduce the need for
                repeated calls, messages, and manual status-chasing.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200/70 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
            <span className="text-slate-500">Practical guides:</span>
            <Link
              to="/blog/how-to-manage-team-tasks"
              className="text-indigo-600 hover:text-teal-600 transition-colors"
            >
              How to Manage Team Tasks &rarr;
            </Link>
            <Link
              to="/blog/manage-daily-business-operations"
              className="text-indigo-600 hover:text-teal-600 transition-colors"
            >
              Managing Daily Small Business Operations &rarr;
            </Link>
            <Link
              to="/usecases"
              className="text-indigo-600 hover:text-teal-600 transition-colors"
            >
              Explore Use Cases &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-sm p-8 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <h2 className="font-outfit text-3xl font-bold mb-4 leading-tight">
                Built for dependable everyday work.
              </h2>
              <p className="text-indigo-200 text-sm leading-relaxed">
                Tasksetu brings together the capabilities individuals and
                growing teams need to organise tasks, manage workflows,
                collaborate, and maintain visibility over everyday work.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Process Builder and SOPs",
                  "Connected task bundles",
                  "WhatsApp task creation and inquiry bot",
                  "Role-based access",
                  "Subtask dependency links",
                  "Notifications and reminders",
                  "Dashboards and reports",
                  "Forms and approvals",
                  "Email and WhatsApp task capture",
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

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Frequently Asked Questions About Task Management Software
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Quick answers about Tasksetu, task tracking, WhatsApp capture, and
            workflow automation for growing teams.
          </p>
        </div>

        <div className="space-y-4">
          {HOME_FAQS.map((item, idx) => (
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

      {/* CTA Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left space-y-3">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
              Start with your own task list. Grow into team accountability.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Bring your daily tasks, follow-ups, and team activities into one
              organised platform. Start by managing your own work, then add team
              workflows, approvals, forms, dashboards, and reporting as your
              business grows.
            </p>
            <div className="pt-2 space-y-0.5">
              <p className="font-outfit text-sm font-bold text-indigo-900">
                Tasksetu – Plan. Execute. Optimize.
              </p>
              <p className="text-xs text-slate-500">
                Simple task, follow-up, and accountability management for
                growing teams.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta("start_free_click", "home_footer_cta")}
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200"
            >
              Start Free
            </a>
            <Link
              to="/contact"
              onClick={() => trackCta("book_demo_click", "home_footer_cta")}
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:shadow hover:translate-y-[-1px] transition-all duration-200"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
