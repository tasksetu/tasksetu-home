import React from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

export default function Pricing() {
  usePageMeta({
    title: "Price for TaskSetu | Plans & Pricing",
    description:
      "Find the price for TaskSetu and compare available plans, features and pricing options for individuals and teams. Choose a plan that fits your work needs.",
    canonicalPath: "/pricing",
  });

  const plans = [
    {
      name: "Free",
      label: "Start free",
      labelColor: "bg-emerald-50 border-emerald-100 text-emerald-700",
      desc: "For individuals getting started with personal task and follow-up tracking.",
      price: "INR 0",
      period: "Free to start",
      features: [
        "Regular tasks & sub-tasks",
        "Quick tasks",
        "Personal dashboard",
        "Basic task tracking",
        "WhatsApp task capture (basic)",
        "Limited email-to-task usage",
      ],
      featured: false,
      buttonText: "Get started",
    },
    {
      name: "Plan",
      label: "For professionals",
      labelColor: "bg-indigo-50 border-indigo-100 text-indigo-700",
      desc: "For focused professionals who need better control over recurring work and follow-ups.",
      price: "INR 199",
      period: "/user/month",
      subtext: "Best for individual professionals and light team usage",
      features: [
        "Everything in Free",
        "Connected task bundles",
        "WhatsApp task creation & alerts",
        "Recurring tasks & routines",
        "Milestone tasks & smart reminders",
        "Basic forms & email-to-task",
      ],
      featured: false,
      buttonText: "Start Plan",
    },
    {
      name: "Execute",
      label: "Popular for teams",
      labelColor: "bg-amber-50 border-amber-100 text-amber-700",
      desc: "For small teams that need shared execution, ownership, approvals, and team visibility.",
      price: "INR 399",
      period: "/user/month",
      subtext: "Best for managers, small teams, and growing operations",
      features: [
        "Everything in Plan",
        "Visual Process Builder",
        "Connected subtasks across task types",
        "Full WhatsApp bot (create & task inquiries)",
        "Team collaboration & ownership",
        "Approvals, workflows & team dashboard",
      ],
      featured: true,
      buttonText: "Start Execute",
    },
    {
      name: "Optimize",
      label: "For growing companies",
      labelColor: "bg-purple-50 border-purple-100 text-purple-700",
      desc: "For growing companies that need stronger controls, permissions, reporting, and support.",
      price: "INR 599",
      period: "/user/month",
      subtext: "Best for larger teams and organization-level execution",
      features: [
        "Everything in Execute",
        "Advanced Process Builder & SOPs",
        "Unlimited WhatsApp task inquiries",
        "Admin controls & advanced permissions",
        "Advanced execution reporting",
        "Priority support & higher limits",
      ],
      featured: false,
      buttonText: "Start Optimize",
    },
  ];

  const faq = [
    {
      q: "Is there a free plan?",
      a: "Yes. The Free plan is available at INR 0 and is intended for individuals who want to start with basic task tracking, quick tasks, and personal follow-up management.",
    },
    {
      q: "How does the WhatsApp task creation and inquiry feature work?",
      a: "TaskSetu connects directly with WhatsApp. You can create tasks by simply sending a message or voice note to the TaskSetu WhatsApp number. You can also chat with TaskSetu to inquire about your pending tasks, overdue follow-ups, and receive instant status updates without opening the web app.",
    },
    {
      q: "What is Process Builder and Connected Task Bundler?",
      a: "Process Builder lets you design visual multi-stage workflows and standard operating procedures (SOPs). The Connected Task Bundler groups multiple task types together, connecting their subtasks with dependency links so work flows in seamless sequence from start to finish.",
    },
    {
      q: "What is the price of the paid plans?",
      a: "Plan is INR 199 per user/month, Execute is INR 399 per user/month, and Optimize is INR 599 per user/month.",
    },
    {
      q: "Which plan is best for a small team?",
      a: "Execute is generally best for small teams because it includes the visual Process Builder, connected subtask bundles, full WhatsApp bot with live inquiries, team approvals, workflows, and team dashboards.",
    },
    {
      q: "Can I start free and upgrade later?",
      a: "Yes. You can start with the Free plan and upgrade whenever you need Process Builder, Connected Task Bundles, WhatsApp task inquiries, team approvals, admin controls, or advanced reporting.",
    },
    {
      q: "Who should choose Optimize?",
      a: "Optimize is suitable for growing companies that need advanced process automation, unlimited WhatsApp inquiries and task bundles, higher usage limits, granular admin permissions, and priority support.",
    },
    {
      q: "How do I start?",
      a: "Use Get started to open TaskSetu, create your account, and choose the plan that fits your work or team.",
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-20 z-0">
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left max-w-4xl">
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-3">
            Simple pricing that scales with{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
              the way you manage work.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed mb-3">
            Start free for personal task tracking. Upgrade when you need
            recurring tasks, team collaboration, approvals, forms, admin
            controls, and stronger visibility across daily execution.
          </p>
          <p className="text-sm text-slate-500 max-w-2xl">
            TaskSetu plans are designed to support different stages of work —
            from individual productivity to team accountability and
            organization-level execution.
          </p>
          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all duration-200 items-center justify-center"
            >
              Start free
            </a>
            <Link
              to="/features"
              className="inline-flex h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm transition-all items-center justify-center"
            >
              Compare features
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`bg-white p-8 rounded-sm border flex flex-col justify-between shadow-sm relative overflow-hidden transition-all duration-200 ${
                p.featured
                  ? "border-indigo-600 ring-2 ring-indigo-600 ring-offset-2 scale-105 md:scale-102 lg:scale-105 z-10"
                  : "border-slate-100 hover:border-slate-200"
              }`}
            >
              <div>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider mb-3 ${p.labelColor}`}
                >
                  {p.label}
                </span>
                <h3 className="font-outfit text-2xl font-bold text-slate-900 mb-2">
                  {p.name}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-3">
                  {p.desc}
                </p>

                <div className="border-t border-slate-100 pt-6 mb-3">
                  <div className="font-outfit text-3xl font-black text-slate-950">
                    {p.price}{" "}
                    <span className="text-xs font-semibold text-slate-400">
                      {p.period}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {p.subtext || "Free to start"}
                  </p>
                </div>

                <ul className="space-y-3 mb-3">
                  {p.features.map((f, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-slate-600"
                    >
                      <span className="text-teal-500 font-bold mt-0.5">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://tasksetu.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center h-8 px-4 text-xs font-bold rounded-sm transition-all duration-200 ${
                  p.featured
                    ? "text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-100 hover:translate-y-[-1px]"
                    : "text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                {p.buttonText}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Helper Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-50/60 via-slate-50 to-teal-50/40 border border-slate-200/50 rounded-sm p-8 lg:p-12 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Which plan should you choose?
            </h2>
            <p className="text-slate-600 text-sm">
              Choose based on how you currently manage work and how much
              accountability you need across people, tasks, and follow-ups.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Choose Free if you are starting alone
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Use Free when you want to capture personal tasks, quick notes,
                basic WhatsApp task entries, and daily work without team-level controls.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Choose Plan if task bundles & routines matter
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Plan is suitable when you need connected task bundles, recurring work,
                milestones, WhatsApp reminders, and structured follow-ups.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Choose Execute if you manage people & workflows
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Execute is ideal when you need visual Process Builder, connected subtasks
                across task types, WhatsApp task inquiries, team approvals, and shared dashboards.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                Choose Optimize if you need enterprise control
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Optimize is designed for growing teams needing advanced SOP automation,
                unlimited WhatsApp inquiries & bundles, admin permissions, and priority support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upgrade Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            What grows as you upgrade?
          </h2>
          <p className="text-slate-600 text-sm">
            TaskSetu plans are built so you can start simple and unlock more
            control as your work becomes more collaborative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
            <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
              More execution power
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Move from basic task tracking to Process Builder workflows, connected task bundles,
              WhatsApp task inquiries, approvals, and live dashboards.
            </p>
          </div>
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
            <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
              More team visibility
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Paid plans help managers and teams see who owns what, what is
              pending, what is overdue, and what needs attention.
            </p>
          </div>
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs">
            <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
              More control
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Higher plans support better admin controls, permissions, limits,
              and support for growing organization needs.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Frequently asked questions
          </h2>
          <p className="text-slate-600 text-sm">
            Quick answers about TaskSetu pricing and plan selection.
          </p>
        </div>

        <div className="space-y-4">
          {faq.map((item, idx) => (
            <details
              key={idx}
              className="bg-white border border-slate-200/60 rounded-sm p-5 hover:border-slate-300 transition-colors group cursor-pointer"
            >
              <summary className="font-outfit text-base font-bold text-slate-900 select-none flex items-center justify-between">
                <span>{item.q}</span>
                <span className="text-slate-400 group-hover:text-slate-600 text-lg">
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

      {/* Final CTA */}
       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left space-y-3">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              Start with the plan that fits today. <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">Upgrade when your work grows.</span>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              TaskSetu helps you begin with simple task tracking and grow into structured team execution, follow-ups, approvals, forms, and reporting.
            </p>
          </div>

          <div className="flex-shrink-0 flex gap-4">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all"
            >
              Start free
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
