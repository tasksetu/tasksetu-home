import React from 'react';
import { Link } from 'react-router-dom';

export default function InsightArticle4() {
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
                  Why We Often Wait for a Follow-Up{" "}
                  <span className="text-indigo-600">
                    Before Starting Work
                  </span>
                </h2>
              </div>

              {/* Intro Section */}
              <div className="space-y-4">
                <div className="pl-4 border-l-2 border-indigo-200 text-slate-700 italic py-1">
                  <p className="text-lg leading-relaxed">
                    A message arrives on Monday morning: “Can you share the updated proposal when you get a chance?”
                  </p>
                </div>
                <p className="text-lg text-slate-700 leading-relaxed">
                  You read it. You understand what needs to be done. You even make a mental note to get to it before the end of the day.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed font-medium">
                  Then Tuesday passes. Wednesday passes.
                </p>
                <p className="text-slate-900 leading-relaxed text-lg font-bold italic pl-4 border-l-2 border-amber-400 bg-amber-50/50 py-2.5 pr-3">
                  On Thursday afternoon, another message pops up: “Hey, just checking in on that proposal—any update?”
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Suddenly, within twenty minutes, the document is open, the numbers are checked, and the file is sent.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  When this happens repeatedly, it is easy to label it as laziness, poor time management, or a lack of accountability. Managers get frustrated having to chase updates, and team members feel guilty for waiting until they were nudged.
                </p>
                <p className="text-lg text-slate-900 leading-relaxed font-bold text-indigo-950 pt-1">
                  Yet in modern workplaces, waiting for a follow-up isn't usually a character flaw. It is a predictable behavioral response to how work is communicated, prioritized, and tracked.
                </p>
              </div>

              {/* Section 1 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Silence Reads as “Low Priority”
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  In a workday packed with competing demands, every task arrives without a built-in urgency meter.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  When a request is open-ended (“when you get a chance”), your brain weighs it against immediate demands. Behavioral economics refers to this as <strong className="font-bold text-indigo-900">present bias</strong> and <strong className="font-bold text-indigo-900">hyperbolic discounting</strong>—humans consistently prioritize immediate, tangible triggers over distant or loosely defined goals. A ringing phone or a meeting in ten minutes wins every time.
                </p>
                <div className="bg-indigo-50/60 p-5 rounded-sm border border-indigo-100 text-slate-800 font-medium leading-relaxed">
                  Without a clear deadline, silence signals that the task can wait. A follow-up changes that signal instantly, converting an abstract request into an active expectation.
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Ambiguity Creates Friction—Follow-Ups Remove It
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Tasks often stall not because people refuse to do them, but because starting requires unmade micro-decisions:
                </p>
                <ul className="space-y-2 pl-1">
                  {[
                    "How detailed does this need to be?",
                    "Who else needs to review it?",
                    "Did priorities shift after yesterday's meeting?"
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-slate-700">
                      <span className="text-indigo-600 font-bold mt-0.5">?</span>
                      <span className="italic">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-slate-600 leading-relaxed text-base">
                  Psychologists refer to this as <strong className="font-bold text-indigo-900">decision fatigue</strong> and <strong className="font-bold text-indigo-900">implementation friction</strong>. When a task lacks clear boundaries, the brain defaults to easier, well-defined wins.
                </p>
                <p className="text-slate-600 leading-relaxed text-base font-medium">
                  A follow-up resolves that hesitation. It confirms the task is still relevant and narrows the focus to “get a version out now.” The friction of deciding when and how to begin disappears because the moment has been chosen for you.
                </p>
              </div>

              {/* Section 3 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  The Hidden Cost of Informal Delegation
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Think about how most work is assigned across teams today:
                </p>
                <div className="flex flex-wrap gap-2 py-2">
                  {[
                    "“Can you look into this?” in a chat thread.",
                    "“Remind me to send that over” at the end of a call.",
                    "“Let's make sure we follow up with the vendor” in a meeting."
                  ].map((item) => (
                    <span key={item} className="inline-flex px-3 py-1.5 bg-slate-100 text-slate-700 rounded-sm text-sm italic font-medium border border-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  When commitments live in scattered conversations, WhatsApp messages, emails, and memory, tracking them requires continuous mental effort. People rarely ignore tasks on purpose; more often, tasks simply lose visibility once they scroll off the screen.
                </p>
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-200 text-slate-800 leading-relaxed">
                  In that environment, the follow-up becomes an unofficial reminder system. Teams unintentionally train themselves to treat the first request as a heads-up, and the second request as the real trigger to begin.
                </div>
              </div>

              {/* Section 4 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  From a Follow-Up Culture to an Ownership Culture
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  A productive workplace should not depend on how frequently a manager asks about a task.
                </p>
                <p className="text-slate-700 leading-relaxed text-base font-semibold">
                  It should depend on how clearly responsibilities are defined and how consistently people manage their commitments.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  This requires a shift in working habits:
                </p>
                <div className="space-y-2.5 py-2">
                  {[
                    { from: "From remembering tasks", to: "to systematically recording them." },
                    { from: "From waiting for instructions", to: "to taking ownership." },
                    { from: "From asking for updates", to: "to making progress visible." },
                    { from: "From reacting to deadlines", to: "to planning ahead." },
                    { from: "From managing activities informally", to: "to measuring outcomes objectively." }
                  ].map((shift) => (
                    <div key={shift.from} className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 border border-slate-100 rounded-sm text-base">
                      <span className="text-slate-500">{shift.from}</span>
                      <span className="text-teal-600 font-bold">&rarr;</span>
                      <span className="font-semibold text-slate-900">{shift.to}</span>
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  It also requires an understanding that every task is not equally urgent.
                </p>
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 text-slate-700 leading-relaxed italic">
                  Research published in <strong>BMC Psychology</strong> in 2025, examining psychological empowerment and workplace procrastination, highlights the importance of psychological ownership and organisational commitment in reducing procrastination. When employees feel responsible for an outcome rather than merely assigned an activity, a stronger sense of accountability can develop.
                </div>
              </div>

              {/* Section 5 */}
              <div className="space-y-5 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  This Is Where TaskSetu Comes In
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  The idea behind TaskSetu emerged from a simple but important workplace observation:
                </p>
                <div className="pl-4 border-l-2 border-indigo-400 bg-indigo-50/40 py-3 pr-4 text-indigo-950 font-semibold italic text-base">
                  Why should an organisation depend on people repeatedly asking about work when there can be a system that makes work visible, trackable and accountable?
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  TaskSetu is built around the belief that managing work should not mean constantly chasing people for updates.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  It should mean creating a structured environment where every task has a clear responsibility, a defined timeline and a visible status.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  Instead of depending on individual reminders, managers and employees can work through a common task-management system.
                </p>

                <p className="font-outfit text-lg font-bold text-slate-900 pt-2">
                  With TaskSetu:
                </p>

                <div className="space-y-4">
                  {[
                    {
                      num: "1",
                      title: "Every task has an owner.",
                      desc: "Responsibilities become clear. Employees know what they are expected to deliver, and managers know who is accountable for each task."
                    },
                    {
                      num: "2",
                      title: "Deadlines and priorities become visible.",
                      desc: "Employees can understand what needs attention first, plan their work and avoid leaving everything until the last minute."
                    },
                    {
                      num: "3",
                      title: "Progress can be tracked without repeated follow-ups.",
                      desc: "Managers can see which activities are completed, pending or overdue. Employees can also keep track of their own commitments rather than waiting for someone to ask."
                    },
                    {
                      num: "4",
                      title: "Dependencies and coordination become easier.",
                      desc: "When one person's work depends on another person's input, the relationship between tasks becomes easier to understand and manage."
                    },
                    {
                      num: "5",
                      title: "Performance becomes more objective.",
                      desc: "Task-based performance analytics provide insights into assigned tasks, completed work, pending activities, overdue tasks and missed deadlines."
                    }
                  ].map((item) => (
                    <div key={item.num} className="p-5 bg-slate-50/80 border border-slate-200/80 rounded-sm space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex w-7 h-7 rounded-sm bg-indigo-600 text-white text-sm font-bold items-center justify-center shrink-0">
                          {item.num}
                        </span>
                        <h4 className="font-outfit text-lg font-bold text-slate-900">{item.title}</h4>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-base pl-10">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-slate-600 leading-relaxed text-base pt-2">
                  This helps organisations understand actual work patterns instead of relying entirely on personal impressions or occasional conversations.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  It also helps identify where delays are occurring and where processes need improvement.
                </p>
                <p className="text-slate-700 leading-relaxed text-base font-medium">
                  Importantly, TaskSetu is not intended to replace communication, leadership or human judgement. It is intended to reduce the unnecessary effort spent chasing routine updates and create more room for meaningful work.
                </p>

                <p className="text-indigo-700 font-bold text-lg text-center bg-indigo-50 py-4 px-6 rounded-sm border border-indigo-100/80">
                  The real purpose: Making people more responsible, not making managers more watchful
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
