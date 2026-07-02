import React from "react";
import { Link } from "react-router-dom";

export default function Usecases() {
  const scenarios = [
    {
      label: "Quick task capture",
      quote: "“I noted it somewhere, but I forgot to act on it.”",
      desc: "During the day, you receive small but important work from calls, meetings, office discussions, client messages, or your own thoughts. You write some of it in a notepad, some in your phone, and some remains in memory. By evening, only the urgent items are visible and the smaller commitments start slipping.",
      examples: [
        "Call a customer back after lunch.",
        "Share a document with the finance team.",
        "Check whether a pending issue was closed.",
        "Remind a team member about a small correction.",
      ],
      help: "Capture a quick task immediately, add a due date or priority, and keep it in your daily focus list. If the task grows, convert it into a regular task with owner, details, attachments, comments, and follow-ups.",
    },
    {
      label: "Recurring tasks",
      quote: "“This work repeats every day or week, but still gets missed.”",
      desc: "Some tasks are predictable, but they still depend on memory. Daily checks, weekly reporting, monthly payments, compliance reminders, renewals, review meetings, backups, and operational routines often get delayed because no one creates them again and again.",
      examples: [
        "Send every Monday sales update.",
        "Review pending invoices every Friday.",
        "Check daily attendance or operational readiness.",
        "Follow up monthly on subscription renewals.",
      ],
      help: "Create the recurring task once and let TaskSetu generate it based on the schedule. Each occurrence becomes visible, trackable, and accountable instead of depending on someone remembering it.",
    },
    {
      label: "Email follow-ups",
      quote:
        "“Important emails come in, but follow-ups disappear under new emails.”",
      desc: "Email is where many commitments begin, but it is not where execution is managed well. An important customer request, vendor confirmation, HR query, or internal approval can get buried as soon as new emails arrive.",
      examples: [
        "A client asks for an updated proposal.",
        "A vendor sends a quotation for review.",
        "Finance asks for supporting documents.",
        "A senior asks someone to “please check and close this.”",
      ],
      help: "Turn email-based work into tasks with clear ownership and due dates. Instead of searching your inbox again and again, you can track the action in TaskSetu until it is completed.",
    },
    {
      label: "Manager and team tracking",
      quote:
        "“I know I assigned work, but I do not know what is actually moving.”",
      desc: "Managers often lose time asking for status: what is pending, who owns it, what is overdue, what is blocked, and what needs attention today. Without a shared view, follow-up becomes manual and repetitive.",
      examples: [
        "Tasks assigned during a team meeting.",
        "Customer issues distributed across team members.",
        "Internal work that needs daily progress visibility.",
        "Delayed items where no one is clearly accountable.",
      ],
      help: "Assign work with owner, due date, priority, comments, and status. Managers can see what is open, overdue, completed, or stuck without chasing every person individually.",
    },
    {
      label: "Approval workflows",
      quote: "“Approvals are stuck, but no one knows where.”",
      desc: "Approvals usually involve more than one person. A payment, purchase, hiring request, document review, discount approval, or policy exception may move between teams. When the approval path is unclear, the request slows down.",
      examples: [
        "Vendor payment approval.",
        "Purchase or procurement request.",
        "HR or admin request requiring manager approval.",
        "Sequential review by multiple approvers.",
      ],
      help: "Create approval tasks with defined approvers, comments, status, and history. Everyone can see whether the approval is pending, approved, rejected, or waiting for the next person.",
    },
    {
      label: "Operational checklists",
      quote:
        "“We do the same process repeatedly, but consistency depends on people.”",
      desc: "Operations, admin, finance, support, and project teams often repeat the same steps. When the process is managed through memory, spreadsheets, or chat reminders, some steps are skipped and accountability becomes unclear.",
      examples: [
        "Daily store or branch opening checklist.",
        "Weekly reporting checklist.",
        "Month-end finance closure steps.",
        "Customer onboarding or handover process.",
      ],
      help: "Convert repeated work into structured tasks and sub-tasks. Assign each action, track completion, and create a repeatable operating rhythm instead of depending on informal follow-up.",
    },
    {
      label: "Forms and structured requests",
      quote: "“People send requests, but details are incomplete.”",
      desc: "Teams waste time asking for missing information because requests arrive through calls, messages, emails, or half-filled notes. The request may be valid, but the information is not structured enough to act on it quickly.",
      examples: [
        "IT support request without device or issue details.",
        "Admin request without location or urgency.",
        "Customer onboarding request missing documents.",
        "Internal request where the same questions are repeated.",
      ],
      help: "Create forms for common request types. Collect the required details upfront and convert submissions into trackable tasks so your team can act faster.",
    },
    {
      label: "Personal to team execution",
      quote:
        "“I started with my own task list, but now I need others involved.”",
      desc: "Many professionals begin by organizing their own work. As responsibilities grow, the same person needs to delegate, review, approve, and track progress across others. A private to-do list is no longer enough.",
      examples: [
        "A founder coordinating with a small team.",
        "A manager tracking multiple employees.",
        "A project lead managing cross-functional tasks.",
        "A working professional balancing personal and team commitments.",
      ],
      help: "Start with personal task management and expand into team execution when needed. Add users, assign work, monitor progress, and build accountability without changing your work system.",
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left max-w-4xl">
            <h1 style={{ lineHeight: '1.1' }} className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-snug mb-3">
              Work gets missed when it stays in your head,{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                notebook, chat, or email.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
              TaskSetu helps you capture every important action, convert it into
              accountable work, and follow it through until completion — whether
              you are managing only your own tasks or an entire team.
            </p>
            <div className="mt-8 flex flex-wrap justify-start gap-4">
              <a
                href="https://tasksetu.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all duration-200 items-center justify-center"
              >
                Start organizing work
              </a>
              <Link
                to="/features"
                className="inline-flex h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm transition-all duration-200 items-center justify-center"
              >
                Explore features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scenarios Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Find the scenario that feels familiar
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Most people do not fail because they do not work hard. They fail
            because work is scattered. One task is in email, one in WhatsApp,
            one in a meeting note, one on paper, and one is simply remembered
            too late.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {scenarios.map((sc, index) => (
            <article
              key={index}
              className="bg-white p-8 rounded-sm border border-indigo-100/50 hover-lift shadow-sm space-y-6 flex flex-col justify-between border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/40 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  {sc.label}
                </span>
                <h3 className="font-outfit text-xl font-bold text-slate-950 leading-snug">
                  {sc.quote}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {sc.desc}
                </p>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <strong className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                    Typical examples
                  </strong>
                  <ul className="list-disc pl-5 text-slate-600 text-xs space-y-1.5">
                    {sc.examples.map((ex, idx) => (
                      <li key={idx}>{ex}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <strong className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
                  How TaskSetu helps
                </strong>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {sc.help}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Progress Steps / Soft Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-50/60 to-teal-50/50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 shadow-sm">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-outfit text-3xl font-bold text-slate-950 mb-4">
              From scattered work to completed work
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              TaskSetu is designed around the natural journey of work: capture
              it, organize it, assign it, and complete it with visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: 1,
                title: "Capture",
                desc: "Record quick tasks, regular tasks, recurring work, email follow-ups, or form-based requests before they get lost.",
              },
              {
                num: 2,
                title: "Organize",
                desc: "Add due dates, priority, descriptions, sub-tasks, files, comments, and required approval flow.",
              },
              {
                num: 3,
                title: "Assign",
                desc: "Give clear ownership to yourself or your team so everyone knows what has to be done and by when.",
              },
              {
                num: 4,
                title: "Track",
                desc: "Use dashboards, overdue views, follow-ups, and task history to keep work moving until completion.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
              >
                <span className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-outfit font-black text-sm mb-4">
                  {step.num}
                </span>
                <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Cards Personas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-outfit text-3xl font-bold text-slate-950 mb-3">
            Built for individuals, managers, and growing teams
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            TaskSetu can start as a personal execution tool and grow into a team
            accountability system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
              Working professionals
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Manage daily tasks, quick reminders, follow-ups, recurring
              routines, and commitments from meetings, calls, and email.
            </p>
          </div>
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
              Managers and team leads
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Assign work, track status, reduce repeated follow-up, and keep
              ownership clear across team members.
            </p>
          </div>
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
              Operations and support teams
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Run checklists, handle incoming requests, track SLA-style
              follow-ups, and standardize routine work.
            </p>
          </div>
        </div>
      </section>

      {/* Example List Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50 border-y border-slate-100 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-outfit text-3xl font-bold text-slate-900 mb-3">
            Work you can start managing in TaskSetu
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Start with the work that already creates daily pressure. Bring it
            into TaskSetu and make the next action visible.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              title: "Daily personal tasks",
              desc: "Calls, reminders, pending checks, small follow-ups.",
            },
            {
              title: "Team assignments",
              desc: "Meeting actions, ownership-based work, project tasks.",
            },
            {
              title: "Recurring routines",
              desc: "Daily checks, weekly reviews, monthly renewals.",
            },
            {
              title: "Approval tasks",
              desc: "Payments, purchases, HR requests, document reviews.",
            },
            {
              title: "Email follow-ups",
              desc: "Client commitments, vendor replies, internal requests.",
            },
            {
              title: "Form submissions",
              desc: "Support requests, admin needs, onboarding details.",
            },
            {
              title: "Milestone tracking",
              desc: "Important deliverables, project checkpoints, target dates.",
            },
            {
              title: "Operational checklists",
              desc: "Repeatable work where consistency matters.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <strong className="text-sm font-bold text-slate-900 block mb-1">
                {item.title}
              </strong>
              <span className="text-xs text-slate-500 leading-relaxed">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-3xl">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Use TaskSetu first for the work you are currently forgetting.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              You do not need to change everything on day one. Start by
              capturing daily tasks and recurring routines. Then add email
              follow-ups, approvals, forms, and team assignments as your work
              system matures.
            </p>
          </div>
          <div className="flex-shrink-0 flex gap-4">
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200"
            >
              Get started
            </a>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs"
            >
              View plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
