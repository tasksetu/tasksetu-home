import React, { useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

export default function Features() {
  usePageMeta({
    title: "Features of TaskSetu | Tasks, Automation & More",
    description:
      "Explore the features of TaskSetu, including WhatsApp task creation, workflow automation, recurring tasks, approvals, custom forms and team progress tracking.",
    canonicalPath: "/features",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const features = [
    {
      id: "dashboard",
      icon: "▣",
      title: "Dashboard",
      desc: "See today’s focus, overdue work, upcoming tasks, quick tasks, progress, and work needing attention.",
    },
    {
      id: "process-builder",
      icon: "⎇",
      title: "Process builder",
      desc: "Design structured, visual workflows and SOPs with stage transitions, automated routing, and approvals.",
    },
    {
      id: "task-bundler",
      icon: "⛓",
      title: "Connected task bundler",
      desc: "Bundle multiple task types into connected packages where subtasks are linked with dependencies and synced progress.",
    },
    {
      id: "whatsapp-integration",
      icon: "💬",
      title: "WhatsApp task & inquiry",
      desc: "Create tasks directly from WhatsApp messages and get live task status inquiries, updates, and reminders in chat.",
    },
    {
      id: "quick-tasks",
      icon: "⚡",
      title: "Quick tasks",
      desc: "Capture one-line tasks instantly when work appears during calls, meetings, chats, or thoughts.",
    },
    {
      id: "regular-tasks",
      icon: "✓",
      title: "Regular tasks",
      desc: "Create structured tasks with owner, due date, priority, status, category, details, and visibility.",
    },
    {
      id: "subtasks",
      icon: "↳",
      title: "Sub-tasks",
      desc: "Break bigger work into smaller action items so progress is easier to track and complete.",
    },
    {
      id: "recurring-tasks",
      icon: "⟳",
      title: "Recurring tasks",
      desc: "Automatically create repeat work for daily, weekly, monthly, yearly, or custom routines.",
    },
    {
      id: "milestones",
      icon: "◆",
      title: "Milestone tasks",
      desc: "Track important checkpoints as standalone milestones or milestones linked to larger work.",
    },
    {
      id: "approvals",
      icon: "✔",
      title: "Approval tasks",
      desc: "Route work for review and sign-off using individual, any-one, all-must, or sequential approval.",
    },
    {
      id: "forms",
      icon: "▤",
      title: "Custom forms",
      desc: "Build internal or external forms to collect structured information before work begins.",
    },
    {
      id: "email-to-task",
      icon: "✉",
      title: "Email-to-task",
      desc: "Convert important emails into trackable work so inbox action items do not get missed.",
    },
    {
      id: "comments-mentions",
      icon: "@",
      title: "Comments and mentions",
      desc: "Discuss work inside the task and mention people when their attention or input is needed.",
    },
    {
      id: "attachments",
      icon: "📎",
      title: "Attachments",
      desc: "Keep files, documents, proofs, and supporting material attached to the relevant task.",
    },
    {
      id: "history",
      icon: "↺",
      title: "Activity history",
      desc: "Review updates, status movement, decisions, and important changes connected to work.",
    },
    {
      id: "notifications",
      icon: "🔔",
      title: "Notifications and reminders",
      desc: "Use in-app and email notifications for assignments, reminders, updates, and approvals.",
    },
    {
      id: "team-roles",
      icon: "👥",
      title: "Organization and team roles",
      desc: "Support organization admins, managers, and users with role-based access and responsibility.",
    },
    {
      id: "reports",
      icon: "▥",
      title: "Reports and execution review",
      desc: "Review completed work, overdue tasks, team progress, recurring execution, and follow-ups.",
    },
    {
      id: "storage",
      icon: "☁",
      title: "Storage and file controls",
      desc: "Manage file usage with plan-based storage limits and file-size controls.",
    },
  ];

  const featureDetails = [
    {
      id: "dashboard",
      title: "Dashboard",
      desc1:
        "The dashboard is the daily command center of Tasksetu. It gives users a clean view of what is due today, what has slipped, what is coming next, what was recently completed, and which tasks need action before the day becomes noisy. Instead of opening every task manually, users can start from a focused work view and move directly to the items that matter.",
      desc2:
        "For managers, dashboard visibility becomes even more useful because it helps identify pending work, overdue assignments, approval bottlenecks, and follow-ups that need attention without repeated status chasing.",
      points: ["Today focus", "Overdue visibility", "Progress review"],
    },
    {
      id: "process-builder",
      title: "Process builder",
      desc1:
        "The Process Builder empowers teams to design, visualize, and standardize multi-step operational workflows. Instead of relying on manual instructions, scattered messages, or loose task lists, teams can build automated pipelines where tasks transition smoothly through predefined stages, validation checkpoints, and milestone reviews.",
      desc2:
        "Ideal for onboarding, procurement, client handoffs, and standard operating procedures (SOPs). With conditional branch logic and role-based step routing, every team member knows their exact responsibility at every phase of the process.",
      points: [
        "Visual workflow design",
        "Stage transitions",
        "SOP automation",
        "Conditional routing",
      ],
    },
    {
      id: "task-bundler",
      title: "Connected task bundler",
      desc1:
        "The Connected Task Bundler allows you to group different task types—such as regular tasks, milestones, approvals, and custom forms—into unified execution bundles. Within each bundle, subtasks across various task types are interconnected with clear dependency relationships.",
      desc2:
        "When a subtask finishes, connected downstream tasks unlock automatically. This prevents tasks from floating in silos, gives managers 360-degree visibility over multi-part projects, and ensures that complex deliverables move forward in perfect harmony.",
      points: [
        "Multi-type bundling",
        "Connected subtasks",
        "Dependency mapping",
        "Cohesive execution",
      ],
    },
    {
      id: "whatsapp-integration",
      title: "WhatsApp task creation & inquiry",
      desc1:
        "Bring task management directly into the messaging app your team uses every hour. With TaskSetu's WhatsApp integration, users can create tasks on the fly simply by sending a text message, forwarding client requirements, or dropping a voice note to the TaskSetu WhatsApp assistant.",
      desc2:
        "Beyond fast capture, users and managers can query TaskSetu right inside WhatsApp to receive real-time task status updates, check overdue work, inquire about assigned items, and receive timely nudges without switching between apps.",
      points: [
        "WhatsApp task capture",
        "Instant task inquiries",
        "Voice note & text capture",
        "Real-time chat alerts",
      ],
    },
    {
      id: "quick-tasks",
      title: "Quick tasks",
      desc1:
        "Quick tasks are built for the moment when work appears suddenly: during a call, in a meeting, after a chat message, or while remembering a personal follow-up. Users can create a one-line task quickly without filling a long form.",
      desc2:
        "When a quick task becomes important, it can be converted into a regular task and enriched with details such as owner, due date, priority, category, and sub-tasks. This keeps capture fast while still allowing structure later.",
      points: ["Fast capture", "Convert later", "Daily reminders"],
    },
    {
      id: "regular-tasks",
      title: "Regular tasks",
      desc1:
        "Regular tasks are the main work unit in Tasksetu. They help users define what needs to be done, who owns it, when it is due, how important it is, and what status it is currently in.",
      desc2:
        "This is where scattered work becomes clear work. A task can carry a description, category, priority, due date, owner, comments, attachments, and tracking details so that both individual and team responsibilities remain visible.",
      points: [
        "Owner and due date",
        "Priority and status",
        "Clear work record",
      ],
    },
    {
      id: "subtasks",
      title: "Sub-tasks",
      desc1:
        "Sub-tasks help users divide larger work into smaller, manageable steps. Instead of keeping a big task vague, users can break it into the actual activities required to complete it.",
      desc2:
        "This is useful for multi-step work, planning, delegation, and progress tracking. Sub-tasks make it easier to understand whether work is actually moving or only sitting as a broad task title.",
      points: ["Step-by-step work", "Better tracking", "Progress clarity"],
    },
    {
      id: "recurring-tasks",
      title: "Recurring tasks",
      desc1:
        "Recurring tasks are meant for routine responsibilities that should not depend on memory. Users can set work to repeat on daily, weekly, monthly, yearly, or custom schedules so repeated duties stay visible without manual recreation.",
      desc2:
        "This supports office routines, compliance checks, personal habits, monthly reviews, weekly follow-ups, and repeated operational work. Tasksetu helps routine work appear at the right time instead of being rediscovered after it is missed.",
      points: ["Daily to yearly", "Custom schedules", "Routine discipline"],
    },
    {
      id: "milestones",
      title: "Milestone tasks",
      desc1:
        "Milestones help track important checkpoints that deserve separate attention. A milestone can stand on its own with its own due date, or it can be linked with a larger task when work is moving through phases.",
      desc2:
        "This helps users track launches, review points, delivery checkpoints, project phases, and important internal commitments without mixing everything into one long task list.",
      points: ["Standalone milestones", "Linked milestones", "Phase tracking"],
    },
    {
      id: "approvals",
      title: "Approval tasks",
      desc1:
        "Approval tasks make decision-making visible. When work needs review, confirmation, or sign-off, Tasksetu can route it through different approval patterns such as single approval, any-one approval, all-must-approve, or sequential approval.",
      desc2:
        "Approvers can take action with comments, and the decision trail stays connected with the task. This reduces dependency on scattered emails, verbal confirmations, and message threads when approvals need to be reviewed later.",
      points: ["Approval flows", "Decision comments", "Review trail"],
    },
    {
      id: "forms",
      title: "Custom forms",
      desc1:
        "Custom forms help users collect structured information before work starts. Instead of receiving incomplete inputs through chat, email, or phone calls, teams can publish forms with the fields they need.",
      desc2:
        "Forms can be used internally within an organization or externally for public submissions, depending on the setup. They are useful for requests, data collection, feedback, internal processes, and work intake where consistent input matters.",
      points: ["Internal forms", "External forms", "Structured input"],
    },
    {
      id: "email-to-task",
      title: "Email-to-task",
      desc1:
        "Email-to-task is designed for users who receive important action items through email. Instead of leaving follow-ups buried in the inbox, users can send or forward emails to Tasksetu and convert them into trackable work.",
      desc2:
        "This is especially useful for managers, operations teams, support-like workflows, and professionals who receive instructions, approvals, client requests, or internal follow-ups over email. It turns inbox pressure into visible execution.",
      points: ["Inbox to work", "Action tracking", "Follow-up control"],
    },
    {
      id: "comments-mentions",
      title: "Comments and mentions",
      desc1:
        "Comments keep discussion connected with the task. Instead of losing context in separate chats or calls, users can add updates, clarifications, questions, and decisions directly where the work is being tracked.",
      desc2:
        "Mentions help bring the right person into the conversation when their input, update, or confirmation is needed. This keeps collaboration practical without forcing every discussion into a separate tool.",
      points: ["Task discussion", "Mentions", "Context retained"],
    },
    {
      id: "attachments",
      title: "Attachments",
      desc1:
        "Attachments keep supporting material with the work. Users can attach relevant documents, screenshots, proofs, references, or files directly to a task so that people do not need to search across chats, folders, and email threads.",
      desc2:
        "For teams, this creates better accountability because proof, context, and supporting documents remain attached to the task record. Storage availability and file-size limits are controlled by the selected plan.",
      points: ["Task files", "Proof and references", "Plan-based limits"],
    },
    {
      id: "history",
      title: "Activity history",
      desc1:
        "Activity history gives users a reviewable record of how work moved. It helps answer what changed, who updated something, when progress happened, and how a task reached its current state.",
      desc2:
        "This is important for accountability, approvals, reviews, and team discussions because history reduces confusion and helps users understand work movement without depending on memory.",
      points: ["Work movement", "Reviewable trail", "Accountability"],
    },
    {
      id: "notifications",
      title: "Notifications and reminders",
      desc1:
        "Notifications and reminders help users act at the right time. Tasksetu can alert users for assignments, due work, updates, approvals, reminders, and follow-ups so important work does not silently slip.",
      desc2:
        "The goal is not to create noise; it is to bring attention to work that needs action. This becomes especially useful when users manage multiple tasks, teams, deadlines, and approval flows.",
      points: ["In-app alerts", "Email updates", "Due reminders"],
    },
    {
      id: "team-roles",
      title: "Organization and team roles",
      desc1:
        "Tasksetu supports both individual work and organization-based work. Organizations can invite users and use role-based responsibility so every user does not need the same level of access or control.",
      desc2:
        "Organization admins can manage the setup, managers can focus on team execution, and users can focus on assigned work. This makes Tasksetu suitable for individuals first and teams as they grow.",
      points: ["Org admin", "Manager role", "User role"],
    },
    {
      id: "reports",
      title: "Reports and execution review",
      desc1:
        "Reports help users and managers review execution over time. They show what was completed, what is overdue, what is pending, and where repeated follow-up is required.",
      desc2:
        "This supports weekly reviews, one-to-one discussions, team meetings, recurring work checks, and accountability conversations. Reports turn day-to-day task activity into useful work review.",
      points: ["Individual reports", "Team review", "Execution insight"],
    },
    {
      id: "storage",
      title: "Storage and file controls",
      desc1:
        "Storage and file controls help Tasksetu scale responsibly as users attach documents, screenshots, and proofs to work. Plan-based storage limits and maximum file-size controls keep usage predictable.",
      desc2:
        "This is useful for teams that want task records with supporting files while still maintaining control over storage consumption, plan limits, and attachment usage.",
      points: ["Storage by plan", "File-size limits", "Usage control"],
    },
  ];

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-20 z-0">
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        {/* Background Blur Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: H1, description, and CTA buttons */}
            <div className="lg:col-span-6 space-y-6">
              <h1
                style={{ lineHeight: "1.1" }}
                className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-snug text-left"
              >
                Tasksetu features,{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                  clearly explained for real work.
                </span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed text-left">
                Tasksetu brings daily task capture, structured planning,
                follow-ups, approvals, forms, team visibility, notifications,
                reports, and work history into one practical execution system.
                Feature access and usage limits may vary based on the plan you
                choose.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 justify-start">
                <a
                  href="https://tasksetu.app/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  Get started
                </a>
                <button
                  onClick={() => handleScrollToSection("feature-list")}
                  className="inline-flex h-8 px-4 text-xs font-bold text-indigo-600 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:shadow hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
                >
                  View all features
                </button>
              </div>
            </div>

            {/* Right Column: Dashboard Preview Mockup */}
            <div className="lg:col-span-6 relative">
              <div className="bg-slate-900 rounded-sm p-2 shadow-2xl border border-slate-800">
                <div className="flex items-center gap-1.5 px-3 pb-2 border-b border-slate-800 text-[10px] text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-bold">Dashboard</span>
                </div>
                <div className="relative overflow-hidden rounded-sm bg-slate-950">
                  <img
                    src="/assets/tasksetu-dashboard.png"
                    alt="Tasksetu Dashboard"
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

          {/* Intro list */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10">
            <div className="bg-white/80 backdrop-blur-md px-4 py-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-xs font-bold text-indigo-600 uppercase tracking-wide leading-5 mb-1.5 text-left">
                Capture work
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed text-left">
                WhatsApp tasks, quick tasks, regular tasks, and email-to-task.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-md px-4 py-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-xs font-bold text-indigo-600 uppercase tracking-wide leading-5 mb-1.5 text-left">
                Move work
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed text-left">
                Process builder, connected task bundles, subtasks, approvals, and forms.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-md px-4 py-5 rounded-sm border border-slate-100 shadow-sm hover:shadow-md border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-xs font-bold text-indigo-600 uppercase tracking-wide leading-5 mb-1.5 text-left">
                Review work
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed text-left">
                WhatsApp task inquiries, live dashboards, reports, and accountability.
              </p>
            </div>
          </div>

          {/* Plan notice */}
          <div className="mt-4 bg-gradient-to-r from-indigo-50/50 to-teal-50/50 border border-indigo-100/40 p-5 rounded-sm text-xs text-slate-600 leading-relaxed text-left">
            <strong className="text-slate-900 block font-bold mb-1 text-left">
              Feature availability depends on your plan.
            </strong>
            Tasksetu supports individual and organization usage. The
            features you can access, monthly usage caps, storage limits,
            file-size limits, and advanced controls depend on the selected
            plan. The pricing page explains plan-wise availability and
            limits.
          </div>
        </div>
      </section>

      {/* Feature Grid / Index */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20"
        id="feature-list"
      >
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Tasksetu capabilities at a glance.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            This page explains the core product capabilities directly, feature
            by feature. Use cases are kept separate, so visitors can quickly
            understand what each capability does inside Tasksetu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.id}
              className="bg-white p-6 rounded-sm border border-slate-100 hover-lift shadow-sm flex flex-col justify-between border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300"
            >
              <div>
                <span className="w-10 h-10 rounded-sm bg-indigo-50 text-indigo-600 flex items-center justify-center font-outfit text-lg font-bold mb-4">
                  {f.icon}
                </span>
                <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {f.desc}
                </p>
              </div>
              <button
                onClick={() => handleScrollToSection(f.id)}
                className="mt-5 text-xs font-bold text-indigo-600 hover:text-indigo-700 text-left"
              >
                Read more &darr;
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Detail Stack */}
      <section className="bg-slate-50 border-y border-slate-100 py-20 mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-outfit text-3xl font-bold text-slate-900 mb-4">
              Feature details.
            </h2>
            <p className="text-slate-600 text-base">
              Each capability is explained separately so visitors can clearly
              understand what Tasksetu offers before moving to the use cases
              page.
            </p>
          </div>

          <div className="space-y-12">
            {featureDetails.map((detail) => (
              <div
                key={detail.id}
                id={detail.id}
                className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm scroll-mt-24 space-y-6"
              >
                <h2 className="font-outfit text-2xl font-bold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent inline-block">
                  {detail.title}
                </h2>
                <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
                  <p>{detail.desc1}</p>
                  <p>{detail.desc2}</p>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {detail.points.map((pt) => (
                    <span
                      key={pt}
                      className="px-3.5 py-1.5 rounded-full bg-indigo-50/40 border border-indigo-100/40 text-indigo-600 text-xs font-semibold"
                    >
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built as a follow through system note panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-slate-950 text-white rounded-sm p-8 lg:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-outfit text-3xl font-bold leading-tight">
                Built as a work follow-through system, not just a task list.
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Tasksetu combines WhatsApp capture & inquiry, visual process building, connected task bundles, ownership, reminders, approvals, forms, reports, and history so individuals and teams can reduce missed follow-ups and repeated status chasing.
              </p>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-sm text-xs text-slate-400 leading-relaxed">
                Feature access, monthly caps, storage, file-size limits, and
                advanced controls are based on the plan selected by the user or
                organization. Please refer to the pricing page for plan-wise
                availability and limits.
              </div>
            </div>
            <div className="lg:col-span-5 space-y-3">
              {[
                "Capture tasks instantly via web & WhatsApp",
                "Design standardized SOPs with Process Builder",
                "Bundle connected subtasks across task types",
                "Query live task status & get alerts in WhatsApp",
                "Control decisions with approvals and forms",
                "Review execution with dashboards and reports",
              ].map((item) => (
                <div
                  key={item}
                  className="p-4 rounded-sm bg-slate-900/50 border border-slate-900 text-sm font-semibold text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Start simple. Add structure only when the task needs it.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Use Tasksetu to capture tasks, plan daily work, manage follow-ups,
              assign ownership, collect approvals, use forms, and review
              progress from one focused workspace.
            </p>
          </div>
          <div className="flex-shrink-0">
             <a
                  href="https://tasksetu.app/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all duration-200 items-center justify-center"
                >
                  Get started
                </a>
          </div>
        </div>
      </section>

      {/* Waitlist Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-sm p-8 max-w-md w-full shadow-2xl border border-slate-100 space-y-6 relative border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xl font-bold p-1"
            >
              ×
            </button>
            <h2 className="font-outfit text-2xl font-bold text-slate-950">
              Tasksetu early access
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              We are preparing Tasksetu for early users and teams. Send a note
              and we will follow up when demos and onboarding open.
            </p>
            <div className="flex gap-3 pt-2">
              <Link
                to="/contact"
                onClick={() => setIsModalOpen(false)}
                className="flex-grow inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-sm"
              >
                Request early access
              </Link>
              <button
                onClick={() => setIsModalOpen(false)}
                className="inline-flex h-8 px-4 text-xs font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-sm items-center justify-center"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
