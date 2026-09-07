import React from 'react';
import { Link } from 'react-router-dom';

export default function InsightArticle3() {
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
                  The Psychology of{" "}
                  <span className="text-indigo-600">
                    “I’ll Do It Later.”
                  </span>
                </h2>
              </div>

              {/* Intro Section */}
              <div className="space-y-4">
                <p className="text-lg font-semibold text-slate-800 leading-relaxed">
                  “I’ll do it later.”
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  You say it when an email needs a reply.
                </p>
                <div className="pl-4 border-l-2 border-indigo-200 text-slate-600 italic space-y-2">
                  <p>“I’ll send the document after lunch.”</p>
                  <p>“I’ll call the client in an hour.”</p>
                  <p>“I’ll update the report before I leave.”</p>
                </div>
                <p className="text-lg text-slate-700 leading-relaxed pt-2">
                  Nothing seems wrong with the decision. The task isn't being rejected. It isn't even being forgotten. You are simply deciding that later is a better time to do it.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  But then later becomes tomorrow. Tomorrow becomes next week. And eventually someone asks:
                </p>
                <p className="text-slate-900 leading-relaxed text-lg font-bold italic pl-4 border-l-2 border-amber-400 bg-amber-50/50 py-2">
                  “What happened to this?”
                </p>
                <p className="text-lg font-bold text-indigo-950 pt-2">
                  So why do we keep postponing work even when we know it needs to be done?
                </p>
              </div>

              {/* Section 1 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Sometimes, the Problem Isn't the Work. It's How the Work Feels.
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  We often think procrastination means being lazy or lacking discipline. Psychology tells a more interesting story.
                </p>
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 text-slate-700 leading-relaxed">
                  A major meta-analysis by psychologist Piers Steel examined <strong>691 correlations</strong> from research on procrastination. It found that some of the strongest predictors were <em>task aversiveness</em>, <em>delay of reward</em>, <em>impulsiveness</em>, and <em>self-efficacy</em>.
                </div>
                <p className="text-slate-700 font-semibold text-base">
                  In simple terms, we're more likely to postpone something when:
                </p>
                <ul className="space-y-2">
                  {[
                    "it feels unpleasant",
                    "the reward for finishing it is far away",
                    "something more interesting is available right now",
                    "or we're not confident about how to tackle it"
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base text-slate-700">
                      <span className="text-teal-600 font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-slate-600 leading-relaxed text-base pt-2">
                  Think about two tasks:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Task 1</span>
                    <p className="text-slate-800 font-medium">Reply to a difficult client email.</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Task 2</span>
                    <p className="text-slate-800 font-medium">Check your messages.</p>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  You know which one is more important. But the second one feels easier.
                </p>
                <p className="text-slate-900 leading-relaxed text-base font-bold text-indigo-900">
                  And your brain doesn't always choose what is most important. It often chooses what feels easier right now.
                </p>
              </div>

              {/* Section 2 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  “Later” Feels Like a Decision. But It Isn't Really a Plan.
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  There is something interesting about the word <em>later</em>. It sounds specific enough to reassure us. But it isn't specific at all.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                  <div className="p-4 bg-amber-50/60 border border-amber-200/80 rounded-sm">
                    <p className="font-bold text-slate-900 mb-1">“I'll call the client later.”</p>
                    <p className="text-sm text-slate-600">The first is an <strong>intention</strong>.</p>
                  </div>
                  <div className="p-4 bg-teal-50/60 border border-teal-200/80 rounded-sm">
                    <p className="font-bold text-slate-900 mb-1">“I'll call the client at 3 PM.”</p>
                    <p className="text-sm text-slate-600">The second is a <strong>plan</strong>.</p>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  Research on implementation intentions has shown that converting a goal into a specific action plan can improve the likelihood of following through.
                </p>
                <p className="text-slate-700 font-medium text-base">
                  The difference is surprisingly simple:
                </p>
                <div className="pl-4 border-l-2 border-indigo-200 space-y-3 py-1">
                  <div>
                    <p className="font-semibold text-slate-800">“I should do this.”</p>
                    <p className="text-sm text-slate-600">Leaves the decision open.</p>
                  </div>
                  <div className="pt-2">
                    <p className="font-semibold text-slate-800">“When X happens, I will do Y.”</p>
                    <p className="text-sm text-slate-600">Reduces the decision that has to be made later.</p>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Why Tomorrow Always Seems to Have More Time
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  There's another trap hiding inside “I'll do it later.” We tend to imagine that our future self will have more time.
                </p>
                <div className="flex flex-wrap gap-2 py-2">
                  {["Fewer emails", "Fewer meetings", "Fewer interruptions", "More energy", "More motivation"].map(item => (
                    <span key={item} className="inline-flex px-3 py-1 bg-slate-100 text-slate-600 rounded-sm text-sm font-medium">
                      Tomorrow: {item}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  Of course, tomorrow usually arrives with its own problems. So the task moves again.
                </p>
                
                {/* Progression Bar */}
                <div className="py-3">
                  <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-bold text-slate-700 bg-slate-50 p-4 rounded-sm border border-slate-200">
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-slate-800">Today</span>
                    <span className="text-indigo-500">&rarr;</span>
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-slate-800">Tomorrow</span>
                    <span className="text-indigo-500">&rarr;</span>
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-slate-800">Later</span>
                    <span className="text-indigo-500">&rarr;</span>
                    <span className="px-2.5 py-1 bg-red-50 border border-red-200 rounded text-red-700">Eventually Urgent</span>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed text-base">
                  And suddenly something that could have taken 20 minutes requires an hour because it now comes with a deadline, a follow-up, or an escalation.
                </p>
                <p className="text-slate-700 leading-relaxed text-base font-semibold">
                  The deadline didn't make the task more important. It simply made the consequences of delaying it impossible to ignore.
                </p>
              </div>

              {/* Section 4 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  This Happens in Indian Workplaces Too
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Procrastination isn't just an individual behaviour. It becomes particularly interesting when work has to move between people.
                </p>
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-100 text-slate-700 leading-relaxed">
                  A <strong>2024 study of 168 employees from Indian multinational companies</strong> found a significant relationship between self-efficacy and procrastination, adding Indian workplace evidence to the broader research on task postponement.
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  And there is another interesting signal from India's workplace technology landscape.
                </p>
                <div className="bg-indigo-50/50 p-6 rounded-sm border border-indigo-100 text-slate-700 leading-relaxed">
                  A <strong>2025 Zoho survey</strong> reported that <strong>37% of Indian respondents</strong> relied on manual methods for task delegation, while only <strong>14%</strong> reported using automated task delegation. The reliance on manual delegation was even higher among remote employees, at around <strong>53%</strong>.
                </div>
                <p className="text-slate-700 font-semibold text-base pt-2">
                  Think about what “manual task delegation” often looks like:
                </p>
                <div className="flex flex-wrap gap-2 py-2">
                  {[
                    "“Can you take care of this?”",
                    "“Please remind me tomorrow.”",
                    "“I'll send it on WhatsApp.”",
                    "“It's in the Excel sheet.”",
                    "“We discussed it in the meeting.”"
                  ].map(item => (
                    <span key={item} className="inline-flex px-3 py-1.5 bg-slate-100 text-slate-700 rounded-sm text-sm italic font-medium border border-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base font-medium">
                  The work exists. The intention exists. But the structure around the work may not.
                </p>
              </div>

              {/* Section 5 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  One Person's “Later” Can Become Another Person's “Follow-Up”
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  This is where procrastination becomes an organisational problem.
                </p>
                <div className="pl-4 border-l-2 border-indigo-200 text-slate-600 space-y-2 py-1">
                  <p>Imagine a manager asks: <em>“Can you get the quotation approved?”</em></p>
                  <p>The employee thinks: <em>I'll do it later.</em></p>
                  <p>The manager assumes it's being handled.</p>
                  <p>The vendor is waiting.</p>
                  <p>The client is waiting.</p>
                  <p>Another team member is waiting for the approval.</p>
                  <p className="pt-2 font-medium text-slate-800">Eventually the manager asks: <em>“Did you follow up?”</em></p>
                </div>
                <p className="text-slate-600 leading-relaxed text-base pt-2">
                  Now the original task has created another task:
                </p>
                <p className="text-indigo-700 font-bold text-lg text-center bg-indigo-50 py-4 rounded-sm border border-indigo-100/50">
                  Follow up on the task that was supposed to be done.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  This happens repeatedly in organisations. Work doesn't necessarily stop because people don't want to work. Sometimes it stops because the next action isn't visible.
                </p>
              </div>

              {/* Section 6 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Maybe We Don't Need More Discipline
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  We often tell people:
                </p>
                <div className="flex flex-wrap gap-2 py-1">
                  {["“Manage your time better.”", "“Be more disciplined.”", "“Stop procrastinating.”"].map(item => (
                    <span key={item} className="inline-flex px-3 py-1 bg-slate-100 text-slate-700 rounded-sm text-sm font-medium border border-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-base pt-2">
                  But perhaps there is another way to look at it.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  If work is scattered across emails, WhatsApp messages, meetings, spreadsheets, calls and conversations, then remembering what needs to happen next becomes work in itself.
                </p>
                <p className="text-slate-900 leading-relaxed text-base font-bold text-indigo-900">
                  The solution isn't always to ask people to remember more. It is to make the work easier to see, prioritise and act on.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  That's where a good work-management system can make a difference.
                </p>
              </div>

              {/* Section 7 */}
              <div className="space-y-4 pt-4 border-t border-slate-50">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  From “I'll Do It Later” to “It's Scheduled”
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  There is a subtle but important difference between:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm">
                    <p className="font-bold text-slate-900 mb-1">“I'll do it later.”</p>
                    <p className="text-sm text-slate-600">Depends on intention.</p>
                  </div>
                  <div className="p-4 bg-teal-50/50 border border-teal-200 rounded-sm">
                    <p className="font-bold text-slate-900 mb-1">“It's scheduled for 3 PM.”</p>
                    <p className="text-sm text-slate-600">Creates an execution point.</p>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  That distinction is one of the ideas behind Tasksetu.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  The goal isn't simply to create another list of things to do. It's to turn scattered commitments into something clearer:
                </p>
                
                {/* Workflow Sequence */}
                <div className="py-2">
                  <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-bold text-slate-700 bg-slate-50 p-4 rounded-sm border border-slate-200">
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded text-indigo-700">Task</span>
                    <span className="text-teal-600">&rarr;</span>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded text-indigo-700">Owner</span>
                    <span className="text-teal-600">&rarr;</span>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded text-indigo-700">Deadline</span>
                    <span className="text-teal-600">&rarr;</span>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded text-indigo-700">Reminder</span>
                    <span className="text-teal-600">&rarr;</span>
                    <span className="px-3 py-1 bg-teal-50 border border-teal-300 rounded text-teal-800">Follow-up</span>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed text-base font-semibold">
                  Because when the next action is clear, there is less room for “later” to quietly take over.
                </p>
              </div>

              {/* Section 8: Final Thoughts */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Final Thoughts
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  The next time you catch yourself saying: <em>“I'll do it later.”</em> don't immediately blame yourself for procrastinating.
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  Ask a different question:
                </p>
                <p className="text-slate-900 leading-relaxed text-lg font-bold italic text-center bg-indigo-50/50 py-4 rounded-sm border border-indigo-100">
                  “What exactly does later mean?”
                </p>
                <p className="text-slate-600 leading-relaxed text-base">
                  If you can't answer with a time, an owner or a next action, perhaps the problem isn't motivation. Perhaps the task simply hasn't become a plan yet.
                </p>
                <div className="pl-4 border-l-2 border-teal-400 space-y-1 py-1 text-slate-800 font-medium">
                  <p>“I'll do it later” is an <strong>intention</strong>.</p>
                  <p>“I'll do it at 3 PM” is a <strong>commitment</strong>.</p>
                </div>
                <p className="text-slate-900 leading-relaxed text-lg font-bold pt-2">
                  And sometimes, that small difference is enough to keep work moving.
                </p>
              </div>

              {/* Research References */}
              <div className="space-y-4 pt-8 border-t border-slate-100">
                <div className="bg-slate-50 p-6 rounded-sm border border-slate-200 space-y-4">
                  <h4 className="font-outfit text-base font-bold text-slate-900 uppercase tracking-wider">
                    Research References
                  </h4>
                  <ol className="list-decimal pl-5 text-sm text-slate-600 space-y-3">
                    <li>
                      <strong>Steel, P. (2007).</strong> <em>The Nature of Procrastination: A Meta-Analytic and Theoretical Review of Quintessential Self-Regulatory Failure.</em> Psychological Bulletin. The meta-analysis examined 691 correlations and identified task aversiveness, delay, self-efficacy and impulsiveness among the stronger predictors of procrastination.
                    </li>
                    <li>
                      <strong>Singh, K. &amp; Srivastava, A. (2024).</strong> <em>Self-Efficacy and Procrastination: A Correlation Study.</em> International Journal of Indian Psychology. Study of 168 employees from Indian MNCs.
                    </li>
                    <li>
                      <strong>Zoho Workplace — India Survey Report 2025.</strong> Data on task delegation practices among Indian workplace respondents.
                    </li>
                  </ol>
                </div>
              </div>

              {/* About The Psychology of Work in article */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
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
