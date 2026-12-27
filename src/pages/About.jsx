import React from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

export default function About() {
  usePageMeta({
    title: "About Us | TaskSetu Story & Mission",
    description:
      "Learn about TaskSetu, our mission and vision, and how we help individuals and teams organize daily work, manage follow-ups and improve accountability.",
    canonicalPath: "/about",
  });

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-20 z-0">
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left max-w-4xl">
          <h1 style={{ lineHeight: '1.1' }} className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-3">
            Built for people who manage work through <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">meetings, emails, follow-ups, and daily commitments.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
            TaskSetu was created for everyday execution — the client follow-up
            promised in a meeting, the vendor approval waiting on finance, the
            recurring checklist, the task noted during a call, or the email that
            needs action before it gets buried.
          </p>
          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all items-center justify-center"
            >
              Start using TaskSetu
            </a>
            <Link
              to="/features"
              className="inline-flex h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs items-center justify-center"
            >
              Explore features
            </Link>
          </div>
        </div>
      </section>

      {/* Problem & Vision Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Problem */}
          <div className="bg-white p-8 lg:p-10 rounded-sm border border-slate-100 shadow-xs space-y-4 border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h2 className="font-outfit text-2xl font-bold text-slate-900">
              The problem we saw
            </h2>
            <p className="text-slate-600 text-base leading-relaxed font-semibold">
              Most teams do not fail because they do not have work. They
              struggle because small commitments get scattered across emails,
              chats, calls, notebooks, meetings, and memory.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Someone says, “I will do it.” Someone else assumes it is being
              tracked. A follow-up gets missed. A small task becomes urgent. A
              recurring activity depends on someone remembering it manually.
              Over time, teams lose clarity on ownership, priority, and
              progress.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              TaskSetu was built to reduce this gap between commitment and
              completion.
            </p>
          </div>

          {/* Solution / Vision */}
          <div className="bg-gradient-to-br from-indigo-50/60 to-teal-50/40 border border-indigo-100/40 p-8 lg:p-10 rounded-sm space-y-6">
            <h2 className="font-outfit text-2xl font-bold text-slate-900">
              Why TaskSetu exists
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              TaskSetu exists to help people and teams record work once, make
              ownership clear, and stay focused on what deserves attention next.
            </p>
            <ul className="space-y-3.5">
              {[
                "Capture tasks via WhatsApp and web before they are forgotten.",
                "Design standardized SOPs with visual Process Builder.",
                "Bundle multi-step task types with connected subtasks.",
                "Inquire on live task status directly in WhatsApp chat.",
                "Assign ownership and manage multi-level approvals.",
                "Track follow-ups without depending on memory.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <span className="text-teal-500 font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What it helps you do */}
      <section className="bg-slate-50 border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              What TaskSetu helps you do
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              TaskSetu helps individuals and teams capture tasks quickly from WhatsApp or web,
              design visual processes, bundle connected subtasks across task types, track progress,
              manage recurring routines, and stay on top of follow-ups.
            </p>
          </div> 

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Capture work via WhatsApp & Web
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Add quick tasks, send WhatsApp messages, convert emails,
                and record daily commitments before they disappear into chat threads.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Process Builder & Task Bundles
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Standardize multi-step workflows with visual Process Builder, and group
                diverse task types into bundles with connected subtask dependencies.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Live Inquiries & Accountability
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Inquire on task status directly in WhatsApp, track overdue items,
                manage approvals, and view live dashboards without chasing people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
              Who TaskSetu is for
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              TaskSetu is designed for people who handle real daily work — not
              only planned projects, but also the small commitments that keep
              teams and businesses moving.
            </p>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              It works well for professionals, managers, founders, and growing
              teams that need a simple way to capture, assign, review, and
              complete work without creating unnecessary process overhead.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-indigo-600 mb-2">
                Working professionals
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                For people who need to manage daily tasks, reminders, recurring activities,  and personal follow-ups in one place.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-indigo-600 mb-2">
                Managers and team leads
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                For people who assign work, review progress, manage approvals,
                and need clarity on what is pending with whom.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-indigo-600 mb-2">
                Small businesses and operations
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                For teams that coordinate through emails, meetings, calls, and
                informal commitments but need better tracking and
                accountability.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-indigo-600 mb-2">
                Founders and growing teams
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                For teams that want practical execution discipline without
                adopting a heavy project management system too early.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it is different */}
      <section className="bg-slate-50 border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              How TaskSetu is different
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              TaskSetu is not only about creating tasks. It is about helping
              people convert scattered commitments into visible, trackable, and
              accountable work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Not just project management
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Many tools are built around large projects. TaskSetu focuses on
                daily execution, follow-ups, recurring work, and operational
                accountability.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Not a heavy setup
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                You can begin with quick tasks and simple ownership. Teams do
                not need complex configuration before they start getting value.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Not only personal to-dos
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                TaskSetu supports individual productivity, but also helps teams
                assign work, track status, manage approvals, and stay aligned.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Not scattered notes
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Notes, emails, and verbal commitments can become structured
                tasks with owners, due dates, priority, and progress visibility.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Not just reminders
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Reminders are useful, but TaskSetu also focuses on ownership,
                overdue tracking, follow-up visibility, and completion
                discipline.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Designed for practical teams
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                TaskSetu is built for teams that want clarity and accountability
                without forcing everyone into complicated project processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Our product principles
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            TaskSetu is being built with a simple belief: task management should
            make work clearer, not heavier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Simple first",
              desc: "A task system should be easy enough to use daily. If capturing work feels difficult, people will go back to notes, memory, and scattered messages.",
            },
            {
              title: "Ownership matters",
              desc: "Work moves faster when everyone knows who owns what, what is pending, and what needs attention next.",
            },
            {
              title: "Follow-ups deserve visibility",
              desc: "Follow-ups are often where execution breaks. TaskSetu keeps them visible so they do not depend only on memory.",
            },
            {
              title: "Built for real workflows",
              desc: "Work often starts in meetings, emails, calls, and conversations. TaskSetu is designed around those practical workplace realities.",
            },
            {
              title: "Useful for individuals and teams",
              desc: "A person should be able to organize their own work, and a team should be able to coordinate shared execution from the same system.",
            },
            {
              title: "Clarity over complexity",
              desc: "The goal is not to add another layer of process. The goal is to make important work easier to capture, review, and complete.",
            },
          ].map((principle, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs relative flex flex-col justify-between border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <div>
                <span className="inline-flex w-8 h-8 rounded-sm bg-indigo-50 text-indigo-600 flex items-center justify-center font-outfit font-black text-xs mb-4">
                  0{index + 1}
                </span>
                <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                  {principle.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 text-center space-y-6">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 max-w-2xl mx-auto leading-tight">
            Ready to bring clarity to your daily work?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Whether you manage your own tasks or coordinate a team, TaskSetu
            helps you capture work, assign ownership, and track follow-ups
            before they fall through the cracks.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all"
            >
              Get started
            </a>
            <Link
              to="/usecases"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs"
            >
              See use cases
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs"
            >
              View pricing
            </Link>
          </div>

          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Start small with quick tasks. Grow into team execution, recurring
            work, approvals, forms, and follow-up management as your needs
            increase.
          </p>
        </div>
      </section>
    </div>
  );
}
