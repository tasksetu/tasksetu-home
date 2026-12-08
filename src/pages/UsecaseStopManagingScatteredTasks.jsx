import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function UsecaseStopManagingScatteredTasks() {
  const [activeTab, setActiveTab] = useState('all');
  const [completedSubtasks, setCompletedSubtasks] = useState({ 0: true, 1: true });

  const toggleSubtask = (index) => {
    setCompletedSubtasks(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const incomingChannels = [
    { icon: "📧", channel: "Email", message: "“Please review the proposal and send your comments.”", type: "Client Request" },
    { icon: "💬", channel: "WhatsApp", message: "“Can you follow up with the client tomorrow?”", type: "Manager Message" },
    { icon: "🗣️", channel: "Meeting", message: "“Let's prepare the presentation before Friday.”", type: "Team Action" },
    { icon: "📞", channel: "Phone call", message: "“Please get the quotation from the vendor.”", type: "Vendor Follow-up" },
    { icon: "📝", channel: "Notes", message: "“Renew the software subscription.”", type: "Self Reminder" },
    { icon: "📊", channel: "Excel", message: "A list of pending activities being updated manually.", type: "Manual Sheet" }
  ];

  const slippingPoints = [
    {
      title: "Tasks get forgotten",
      desc: "A message gets buried under newer messages. An email remains unread. A note gets lost. A verbal instruction is forgotten.",
      icon: "📭"
    },
    {
      title: "Follow-ups depend on memory",
      desc: "You remember that you need to call someone. But do you remember when, or what specific terms were agreed on?",
      icon: "🧠"
    },
    {
      title: "Managers keep chasing for updates",
      desc: "“Is this done?”, “What is the status?”, “Did you follow up?”, “When will this be completed?”",
      icon: "🔄"
    },
    {
      title: "Priorities become unclear",
      desc: "When everything lives in a different app, deciding what needs urgent attention first becomes harder.",
      icon: "🎯"
    },
    {
      title: "Work gets duplicated",
      desc: "Two people may work on the same deliverable simply because there is no single source of task ownership.",
      icon: "👥"
    }
  ];

  const subtaskList = [
    { text: "Collect requirements from client", done: true },
    { text: "Prepare detailed costing and estimates", done: true },
    { text: "Draft proposal presentation", done: false },
    { text: "Internal team review & approval", done: false },
    { text: "Send final proposal to client", done: false }
  ];

  return (
    <div className="space-y-12 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-16 pb-16 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-teal-200/20 to-indigo-300/20 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <Link to="/usecases" className="inline-flex items-center text-sm font-bold text-indigo-600 hover:text-teal-600 transition-colors mb-2">
                &larr; Back to Use Cases
              </Link>
              
              <div className="flex flex-wrap gap-2 items-center">
                <span className="inline-flex px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-sm">
                  Use Case Deep Dive
                </span>
                <span className="inline-flex px-3 py-1 bg-teal-100 text-teal-700 text-xs font-bold uppercase tracking-wider rounded-sm">
                  Task Consolidation
                </span>
              </div>

              <h1
                style={{ lineHeight: "1.15" }}
                className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight text-left"
              >
                How to Stop Managing Tasks Across{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                  Email, WhatsApp, Excel and Notes
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-slate-800 leading-relaxed font-semibold font-outfit text-left">
                Consolidate your personal and team tasks in one place with Tasksetu.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 justify-start">
                <a
                  href="https://tasksetu.app/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-md shadow-indigo-100 hover:shadow-lg transition-all items-center justify-center"
                >
                  Start Organizing Work Free
                </a>
                <Link
                  to="/features"
                  className="inline-flex h-9 px-5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm transition-all items-center justify-center"
                >
                  Explore Tasksetu Features
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Article Body */}
          <div className="lg:col-span-8 space-y-12">
            <article className="bg-white p-8 lg:p-12 rounded-sm border border-slate-100 shadow-sm border-l-4 border-l-indigo-600 space-y-10">
              
              {/* Intro: Where do your tasks come from? */}
              <div className="space-y-4">
                <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
                  Where do your tasks come from?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {[
                    "An email from a client.",
                    "A WhatsApp message from your manager.",
                    "A discussion during a meeting.",
                    "A phone call with a vendor.",
                    "A quick instruction from a colleague.",
                    "Something you wrote in your notebook.",
                    "Something you added to an Excel sheet.",
                    "And sometimes... something in memory."
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-100 rounded-sm text-sm text-slate-700 font-medium">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="text-lg text-slate-700 leading-relaxed pt-3">
                  The work is everywhere. But when tasks are scattered across different places, <strong className="text-indigo-900 font-bold">keeping track of them becomes a task in itself.</strong>
                </p>
              </div>

              {/* The Problem: Your Work Comes From Everywhere */}
              <div className="space-y-5 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  The Problem: Your Work Comes From Everywhere
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Modern work rarely arrives through a single channel. On any typical day, a manager or professional may receive:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {incomingChannels.map((item, idx) => (
                    <div key={idx} className="p-4 bg-slate-50/80 border border-slate-200/70 rounded-sm hover:border-indigo-300 transition-colors space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{item.icon}</span> {item.channel}
                        </span>
                        <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-xs border border-indigo-100">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 italic">{item.message}</p>
                    </div>
                  ))}
                </div>

                <div className="p-5 bg-amber-50/70 border-l-4 border-l-amber-400 rounded-r-sm text-slate-800 space-y-2">
                  <p className="font-semibold text-slate-900">The tasks are real. The deadlines are real. The responsibilities are real.</p>
                  <p className="text-sm text-slate-700">But because they are scattered, you are constantly left with one stressful question:</p>
                  <p className="font-outfit font-bold text-base text-slate-900 italic">“Where exactly do I look to know everything I need to do?”</p>
                </div>
              </div>

              {/* When Tasks Are Scattered, Work Starts Slipping */}
              <div className="space-y-6 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  When Tasks Are Scattered, Work Starts Slipping
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  When work is spread across email, chats, spreadsheets, notes and memory, several friction points emerge:
                </p>

                <div className="space-y-3">
                  {slippingPoints.map((point, idx) => (
                    <div key={idx} className="p-4 bg-red-50/40 border border-red-100/80 rounded-sm flex items-start gap-3.5">
                      <span className="text-xl mt-0.5">{point.icon}</span>
                      <div className="space-y-1">
                        <h4 className="font-outfit font-bold text-slate-900 text-base">{point.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-base text-slate-700 font-medium pt-2">
                  The problem isn't necessarily a lack of effort. <span className="font-bold text-indigo-900">The problem is the lack of one reliable place for work.</span>
                </p>
              </div>

              {/* What If All Your Tasks Were in One Place? */}
              <div className="space-y-6 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  What If All Your Tasks Were in One Place?
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Imagine opening one system and seeing your entire workday structured with total clarity:
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {[
                    { label: "Today's Tasks", color: "border-amber-400 bg-amber-50/50 text-amber-900", icon: "🟡" },
                    { label: "Overdue Tasks", color: "border-red-400 bg-red-50/50 text-red-900", icon: "🔴" },
                    { label: "Upcoming Tasks", color: "border-blue-400 bg-blue-50/50 text-blue-900", icon: "🔵" },
                    { label: "Assigned to You", color: "border-indigo-400 bg-indigo-50/50 text-indigo-900", icon: "👤" },
                    { label: "Assigned to Team", color: "border-teal-400 bg-teal-50/50 text-teal-900", icon: "👥" },
                    { label: "Recurring Tasks", color: "border-purple-400 bg-purple-50/50 text-purple-900", icon: "🔁" },
                    { label: "Pending Approvals", color: "border-emerald-400 bg-emerald-50/50 text-emerald-900", icon: "✓" }
                  ].map((item, idx) => (
                    <div key={idx} className={`p-3.5 border-l-4 rounded-sm border shadow-xs ${item.color} flex items-center gap-2 font-bold text-xs sm:text-sm`}>
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                <p className="text-slate-700 leading-relaxed text-base">
                  Instead of checking five different places, you have one unified task management system to organize and track your work. <strong>That's the idea behind Tasksetu.</strong>
                </p>
              </div>

              {/* 5-Step System: Bring Scattered Work Together with Tasksetu */}
              <div className="space-y-8 pt-4 border-t border-slate-100">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-sm border border-indigo-100">
                    The 5-Step Framework
                  </span>
                  <h3 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
                    Bring Scattered Work Together with Tasksetu
                  </h3>
                  <p className="text-slate-600 text-base">
                    Tasksetu helps you capture tasks as soon as they come up and organize them into one central workspace.
                  </p>
                </div>

                {/* Step 1: Capture */}
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">1</span>
                    <h4 className="font-outfit text-xl font-bold text-slate-900">Capture (Web & WhatsApp)</h4>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    Create a task the moment work comes to you — send a WhatsApp text or voice note directly to TaskSetu, forward an email, note action items during a call, or use quick capture on web.
                  </p>
                  
                  {/* Interactive UI Mockup: Quick Task Capture */}
                  <div className="bg-white p-5 rounded-sm border border-indigo-100 shadow-sm space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Tasksetu Quick Capture</span>
                      <span className="text-[11px] font-semibold text-teal-600 bg-teal-50 px-2 py-0.5 rounded">Web & WhatsApp Sync</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input 
                        type="text" 
                        readOnly 
                        value="Review vendor agreement and confirm pricing with Rohit" 
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-sm px-3 py-2 text-sm text-slate-800 font-medium"
                      />
                      <button className="h-9 px-4 text-xs font-bold text-white bg-indigo-600 rounded-sm flex items-center justify-center">
                        + Add Task
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-slate-500 pt-1">
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-semibold">💬 WhatsApp entry</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded">📅 Due Today</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded">⚡ High Priority</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded">👤 Assign to Rohit</span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm italic font-medium">
                    You don't have to remember it. You don't have to leave it buried in a conversation. Capture it into TaskSetu via chat or web.
                  </p>
                </div>

                {/* Step 2: Add Structure */}
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">2</span>
                    <h4 className="font-outfit text-xl font-bold text-slate-900">Add Structure & Process Flows</h4>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    A task becomes actionable when you know: What needs to be done? Who owns it? When is it due? For multi-step routines, map the pipeline with Process Builder to enforce standard operating procedures.
                  </p>

                  {/* Comparison Card: Unstructured vs Structured */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-sm space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">Vague Conversation</span>
                      <p className="text-slate-800 font-medium italic">“Please take care of this.”</p>
                      <p className="text-xs text-slate-600">No owner, no due date, easily forgotten in chat history.</p>
                    </div>
                    <div className="p-4 bg-white border-2 border-teal-500 rounded-sm shadow-xs space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-700 block">Structured Tasksetu Task</span>
                      <div className="text-xs space-y-1 text-slate-800 font-medium">
                        <p><strong className="text-slate-900">Task:</strong> Prepare client proposal</p>
                        <p><strong className="text-slate-900">Owner:</strong> Rahul</p>
                        <p><strong className="text-slate-900">Priority:</strong> <span className="text-red-600 font-bold">High</span></p>
                        <p><strong className="text-slate-900">Due:</strong> 6 September</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm italic font-medium">
                    The difference is simple. The work is no longer just a conversation. It is now a trackable task.
                  </p>
                </div>

                {/* Step 3: Break Larger Work Into Smaller Tasks */}
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">3</span>
                    <h4 className="font-outfit text-xl font-bold text-slate-900">Connected Task Bundler & Subtasks</h4>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    Some work cannot be completed in one step. With TaskSetu's Connected Task Bundler, you can bundle multiple task types and link subtasks with dependency relationships so downstream steps unlock automatically as work finishes.
                  </p>

                  {/* Interactive Subtask Screen Mockup */}
                  <div className="bg-white p-5 rounded-sm border border-slate-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="font-outfit font-bold text-slate-900 text-base">Prepare Client Proposal</h5>
                      <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">2 of 5 completed</span>
                    </div>
                    <div className="space-y-2 pt-2">
                      {subtaskList.map((st, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => toggleSubtask(idx)}
                          className={`flex items-center gap-3 p-2.5 rounded-sm border cursor-pointer transition-colors ${
                            completedSubtasks[idx] 
                              ? 'bg-slate-50/80 border-slate-200 text-slate-400 line-through' 
                              : 'bg-white border-indigo-100 text-slate-800 font-medium hover:border-indigo-300'
                          }`}
                        >
                          <input 
                            type="checkbox" 
                            checked={!!completedSubtasks[idx]} 
                            onChange={() => toggleSubtask(idx)}
                            className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" 
                          />
                          <span className="text-sm">{st.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm font-medium">
                    This gives both the person doing the work and the manager a clearer picture of progress.
                  </p>
                </div>

                {/* Step 4: Bring Personal and Team Tasks Together */}
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">4</span>
                    <h4 className="font-outfit text-xl font-bold text-slate-900">Bring Personal and Team Tasks Together</h4>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    Tasksetu isn't only for managers. It unifies individual focus and team execution in the same system:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs space-y-3">
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span>
                        <h5 className="font-outfit font-bold text-slate-900 text-sm">My Tasks (Individual)</h5>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                        <li>• Call ABC client</li>
                        <li>• Review presentation</li>
                        <li>• Submit expense report</li>
                        <li>• Follow up with vendor</li>
                        <li>• Prepare tomorrow's meeting</li>
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs space-y-3">
                      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                        <h5 className="font-outfit font-bold text-slate-900 text-sm">Team Tasks (Manager)</h5>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                        <li>• <strong>Rahul</strong> &rarr; Client proposal</li>
                        <li>• <strong>Priya</strong> &rarr; Vendor quotation</li>
                        <li>• <strong>Amit</strong> &rarr; Monthly report</li>
                        <li>• <strong>Neha</strong> &rarr; Customer follow-up</li>
                      </ul>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm font-medium">
                    Everyone can have visibility into the work that matters to them.
                  </p>
                </div>

                {/* Step 5: Know What Needs Attention */}
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">5</span>
                    <h4 className="font-outfit text-xl font-bold text-slate-900">Know What Needs Attention (Dashboard & WhatsApp Inquiries)</h4>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    Having a list of tasks is useful. Knowing what needs attention right now is even more useful. Check your live dashboard or simply ask TaskSetu on WhatsApp to inquire on your pending tasks and overdue deadlines without opening a browser.
                  </p>

                  {/* Interactive Status Filter Mockup */}
                  <div className="bg-white p-5 rounded-sm border border-slate-200 shadow-sm space-y-4">
                    <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3">
                      {[
                        { id: 'all', label: 'All Tasks', badge: '12' },
                        { id: 'overdue', label: '🔴 Overdue', badge: '3' },
                        { id: 'today', label: '🟡 Today', badge: '4' },
                        { id: 'upcoming', label: '🔵 Upcoming', badge: '5' },
                        { id: 'recurring', label: '🔁 Recurring', badge: '2' }
                      ].map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-3 py-1.5 rounded-sm text-xs font-bold transition-all flex items-center gap-1.5 ${
                            activeTab === tab.id 
                              ? 'bg-indigo-600 text-white shadow-xs' 
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === tab.id ? 'bg-indigo-700 text-white' : 'bg-slate-200 text-slate-700'}`}>
                            {tab.badge}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-red-50/60 border border-red-200 rounded-sm text-xs sm:text-sm font-medium">
                        <div className="flex items-center gap-2 text-slate-900">
                          <span className="w-2 h-2 rounded-full bg-red-600"></span>
                          <span>Send updated pricing sheet to vendor</span>
                        </div>
                        <span className="text-xs font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded">Overdue 1d</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-amber-50/60 border border-amber-200 rounded-sm text-xs sm:text-sm font-medium">
                        <div className="flex items-center gap-2 text-slate-900">
                          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                          <span>Review Q3 client presentation draft</span>
                        </div>
                        <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">Due Today 4 PM</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-sm text-xs sm:text-sm font-medium">
                        <div className="flex items-center gap-2 text-slate-900">
                          <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                          <span>Weekly sales performance sync</span>
                        </div>
                        <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">Recurring (Mon)</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm font-medium">
                    Instead of searching through emails, WhatsApp conversations, spreadsheets and notes, you have a clearer view of what is happening.
                  </p>
                </div>
              </div>

              {/* A Simple Example */}
              <div className="space-y-5 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  A Simple Example
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Imagine a sales manager receives five different requests in one morning:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm">
                    <strong>📧 Email:</strong> “Please send the updated quotation.”
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm">
                    <strong>💬 WhatsApp:</strong> “Can you follow up with the client?”
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm">
                    <strong>🗣️ Meeting:</strong> “Prepare the presentation for Monday.”
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm">
                    <strong>📞 Phone call:</strong> “Get the latest pricing from the supplier.”
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm sm:col-span-2">
                    <strong>📝 Personal note:</strong> “Review pending sales leads.”
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100 rounded-sm space-y-3">
                  <p className="font-outfit font-bold text-slate-900 text-base">
                    With Tasksetu:
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-slate-700">
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-indigo-700">Capture</span>
                    <span>&rarr;</span>
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-indigo-700">Organize</span>
                    <span>&rarr;</span>
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-indigo-700">Prioritize</span>
                    <span>&rarr;</span>
                    <span className="px-2.5 py-1 bg-white border border-slate-200 rounded text-indigo-700">Track</span>
                    <span>&rarr;</span>
                    <span className="px-2.5 py-1 bg-teal-50 border border-teal-300 rounded text-teal-800">Complete</span>
                  </div>
                  <p className="text-sm text-slate-700 font-medium">
                    All five become part of one unified task management workspace. Now you don't have to remember where the work came from — you simply know where the work is.
                  </p>
                </div>
              </div>

              {/* Visual Transformation: Before vs With Tasksetu */}
              <div className="space-y-6 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  From Scattered Tasks to One Clear Workspace
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Before */}
                  <div className="p-6 bg-red-50/50 border border-red-200/80 rounded-sm space-y-4">
                    <div className="flex items-center gap-2 text-red-800 font-outfit font-bold text-lg">
                      <span>❌</span>
                      <h4>Before Tasksetu</h4>
                    </div>
                    <div className="space-y-2 text-sm text-slate-700 font-medium">
                      <div className="p-2 bg-white rounded border border-red-100">📧 Email</div>
                      <div className="text-center text-xs text-red-400">↓</div>
                      <div className="p-2 bg-white rounded border border-red-100">💬 WhatsApp</div>
                      <div className="text-center text-xs text-red-400">↓</div>
                      <div className="p-2 bg-white rounded border border-red-100">🗣️ Meetings & 📞 Calls</div>
                      <div className="text-center text-xs text-red-400">↓</div>
                      <div className="p-2 bg-white rounded border border-red-100">📝 Notes & 📊 Excel</div>
                      <div className="text-center text-xs text-red-400">↓</div>
                      <div className="p-2 bg-white rounded border border-red-100">🧠 Overloaded Memory</div>
                    </div>
                    <div className="p-3 bg-red-100/70 text-red-900 text-center font-bold text-sm rounded">
                      “Where is my task?”
                    </div>
                  </div>

                  {/* With Tasksetu */}
                  <div className="p-6 bg-teal-50/50 border border-teal-200/80 rounded-sm space-y-4">
                    <div className="flex items-center gap-2 text-teal-800 font-outfit font-bold text-lg">
                      <span>✓</span>
                      <h4>With Tasksetu</h4>
                    </div>
                    <div className="space-y-2 text-sm text-slate-700 font-medium">
                      <div className="p-2 bg-white rounded border border-teal-100 text-xs text-slate-600">
                        📧 Email • 💬 WhatsApp • 🗣️ Meetings • 📞 Calls • 📝 Notes
                      </div>
                      <div className="text-center text-xs text-teal-600 font-bold">↓ Captured into</div>
                      <div className="p-3 bg-indigo-600 text-white text-center font-outfit font-bold rounded shadow-sm">
                        Tasksetu Central Hub
                      </div>
                      <div className="text-center text-xs text-teal-600 font-bold">↓ Organized as</div>
                      <div className="p-2 bg-white rounded border border-teal-200 text-xs font-semibold text-slate-800 text-center">
                        Tasks &rarr; Owners &rarr; Deadlines &rarr; Priorities &rarr; Reminders &rarr; Follow-ups &rarr; Completion
                      </div>
                    </div>
                    <div className="p-3 bg-teal-100/80 text-teal-950 text-center font-bold text-sm rounded">
                      One place to manage the work.
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Use Tasksetu for Task Management? */}
              <div className="space-y-5 pt-4 border-t border-slate-100">
                <h3 className="font-outfit text-2xl font-bold text-slate-900">
                  Why Use Tasksetu for Task Management?
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Because task management isn't just about making a list. It's about making sure work doesn't disappear between conversations.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    "Capture tasks quickly",
                    "Organize personal and team tasks",
                    "Assign ownership",
                    "Set deadlines and priorities",
                    "Break work into subtasks",
                    "Track overdue and upcoming work",
                    "Manage recurring activities",
                    "Keep follow-ups visible",
                    "Review work from one place"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-100 rounded-sm text-sm text-slate-800 font-medium">
                      <span className="text-teal-600 font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="text-slate-700 leading-relaxed text-base pt-2">
                  Whether you are managing your own daily tasks or coordinating work across a team, Tasksetu gives your work a central place to live.
                </p>
              </div>

              {/* Stop Searching for Tasks. Start Managing Them. */}
              <div className="space-y-6 pt-6 border-t border-slate-100">
                <h3 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">
                  Stop Searching for Tasks. Start Managing Them.
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  Your work will continue to arrive through email, WhatsApp, meetings, calls and conversations. That's not going to change. What can change is what happens after the work arrives.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-center space-y-2">
                    <p className="text-xs text-slate-500 font-semibold line-through">“I'll remember this.”</p>
                    <p className="text-sm font-bold text-indigo-700">“It's in Tasksetu.”</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-center space-y-2">
                    <p className="text-xs text-slate-500 font-semibold line-through">“I'll follow up later.”</p>
                    <p className="text-sm font-bold text-indigo-700">“It's scheduled.”</p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-center space-y-2">
                    <p className="text-xs text-slate-500 font-semibold line-through">“I think someone is on it.”</p>
                    <p className="text-sm font-bold text-indigo-700">“It's assigned.”</p>
                  </div>
                </div>

                <p className="text-slate-800 font-medium text-base">
                  Bring your scattered tasks together. Manage your work in one place with Tasksetu.
                </p>

                <div className="pt-4 flex flex-wrap gap-4">
                  <a
                    href="https://tasksetu.app/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-md shadow-indigo-100 hover:shadow-lg transition-all items-center justify-center"
                  >
                    Start Free &rarr;
                  </a>
                  <Link
                    to="/features"
                    className="inline-flex h-9 px-5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm transition-all items-center justify-center"
                  >
                    Explore Tasksetu
                  </Link>
                </div>
              </div>

            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 mt-8 lg:mt-0 space-y-6">
            
            {/* Quick Summary Card */}
            <div className="sticky top-24 space-y-6">
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-sm shadow-sm space-y-4">
                <h3 className="font-outfit text-lg font-bold text-slate-900 uppercase tracking-wider">
                  The Tasksetu Way
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Turn messy multi-channel communications into clear, structured, and trackable accountability.
                </p>
                <div className="pt-2 border-t border-slate-200 space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>100% visibility over pending work</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>Zero tasks lost in chat history</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>Effortless team delegation & follow-ups</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-200">
                  <a
                    href="https://tasksetu.app/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-sm"
                  >
                    Get Started Free
                  </a>
                </div>
              </div>

              {/* Related Psychology of Work Series */}
              <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm space-y-4">
                <h3 className="font-outfit text-base font-bold text-slate-900">
                  The Psychology of Work
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Explore our research-backed editorial series on productivity and workplace behavioral science.
                </p>
                <div className="space-y-2 pt-1">
                  <Link
                    to="/insight/thepsychologyofwork/why-we-wait-for-a-follow-up"
                    className="block text-xs font-semibold text-indigo-600 hover:text-teal-600 transition-colors"
                  >
                    &rarr; Why We Often Wait for a Follow-Up Before Starting Work
                  </Link>
                  <Link
                    to="/insight/thepsychologyofwork/ill-do-it-later"
                    className="block text-xs font-semibold text-indigo-600 hover:text-teal-600 transition-colors"
                  >
                    &rarr; The Psychology of “I’ll Do It Later.”
                  </Link>
                  <Link
                    to="/insight/thepsychologyofwork/deciding-where-to-begin"
                    className="block text-xs font-semibold text-indigo-600 hover:text-teal-600 transition-colors"
                  >
                    &rarr; Deciding Where to Begin
                  </Link>
                  <Link
                    to="/insight/thepsychologyofwork/not-bad-at-managing-work"
                    className="block text-xs font-semibold text-indigo-600 hover:text-teal-600 transition-colors"
                  >
                    &rarr; Your Brain Was Never Designed to Remember Everything
                  </Link>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
