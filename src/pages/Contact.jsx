import React from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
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
            Have a question about TaskSetu? <span className="block bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">We are here to help.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
            Whether you need product support, want to explore TaskSetu for your team, have a billing question, or want to share feedback, send us a short note and we will guide you with the next best step.
          </p>
          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <a
              href="mailto:support@tasksetu.com"
              className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all items-center justify-center"
            >
              Email support
            </a>
            <Link
              to="/pricing"
              className="inline-flex h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs items-center justify-center"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Main Email Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-50/70 to-teal-50/50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 shadow-sm text-center space-y-6">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900">One email for all TaskSetu communication</h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            To keep communication simple and easy to track, please use one email address for all support, demo, onboarding, billing, partnership, and feedback enquiries.
          </p>
          <div className="pt-2">
            <a
              href="mailto:support@tasksetu.com"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-sm bg-white border border-slate-200/80 text-lg font-bold text-indigo-600 shadow-sm hover:shadow-md hover:translate-y-[-1px] transition-all"
            >
              support@tasksetu.com
            </a>
          </div>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Please include a clear subject line and a few details about your request so we can understand the context and respond appropriately.
          </p>
        </div>
      </section>

      {/* What you can contact us for */}
      <section className="bg-slate-50 border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">What you can contact us for</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Use the same support email for all TaskSetu-related questions. We will route your request internally and respond with the most relevant next step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Product support</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Get help with login, account access, task creation, recurring tasks, forms, approvals, notifications, or any issue you face while using TaskSetu.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Team demos</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Exploring TaskSetu for your organization? Write to us for a product walkthrough, team setup discussion, or use-case-based demo.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Onboarding help</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Need help setting up your team, roles, users, task workflows, forms, or recurring activities? We can guide you through the setup.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Billing and plans</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Ask questions about pricing, plan limits, paid seats, organization setup, subscription changes, or plan suitability for your team.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Feedback and suggestions</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Share what is working, what is confusing, or what you would like TaskSetu to improve. Product feedback helps us build better.
              </p>
            </div>
            <div className="bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Partnership enquiries</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Reach out for collaboration, integration, business partnership, or other professional enquiries related to TaskSetu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instruction split panels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-xs space-y-4 border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <h2 className="font-outfit text-xl font-bold text-slate-900">What to include in your email</h2>
            <p className="text-slate-500 text-xs leading-relaxed">
              A clear email helps us understand your request faster and respond more effectively.
            </p>
            <ul className="space-y-3.5 pt-2">
              {[
                'Your name and organization name, if applicable.',
                'The email ID used for your TaskSetu account, if your request is account-related.',
                'A short description of the issue, question, or requirement.',
                'Relevant screenshots, error messages, or steps to reproduce the issue, if available.',
                'For demos, mention your team size and the use cases you want to solve.'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-slate-600">
                  <span className="text-teal-500 font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-indigo-50/60 to-teal-50/40 border border-indigo-100/40 p-8 rounded-sm space-y-4">
            <h2 className="font-outfit text-xl font-bold text-slate-900">Suggested subject lines</h2>
            <p className="text-slate-500 text-xs leading-relaxed">
              You can use one of these subject formats so your message is easy to identify.
            </p>
            <ul className="space-y-3.5 pt-2">
              {[
                'Support needed: Login issue',
                'Demo request: TaskSetu for my team',
                'Billing question: Plan and seats',
                'Onboarding help: Organization setup',
                'Feedback: Feature suggestion'
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-slate-600">
                  <span className="text-indigo-600 font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Helpful Links Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">Before you write to us</h2>
          <p className="text-slate-600 text-sm">
            If you are exploring TaskSetu for the first time, these pages may help you understand the product better before contacting us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs flex flex-col justify-between items-start border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <div>
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Explore features</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">
                Understand TaskSetu’s core capabilities like quick tasks, regular tasks, recurring tasks, approvals, forms, dashboards, and reports.
              </p>
            </div>
            <Link
              to="/features"
              className="px-4 py-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100/30 rounded-sm"
            >
              View features
            </Link>
          </div>

          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs flex flex-col justify-between items-start border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <div>
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">See real use cases</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">
                Review practical scenarios where TaskSetu can help individuals, managers, founders, and teams stay on top of daily execution.
              </p>
            </div>
            <Link
              to="/usecases"
              className="px-4 py-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100/30 rounded-sm"
            >
              View use cases
            </Link>
          </div>

          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs flex flex-col justify-between items-start border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <div>
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Check plans</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">
                Compare plans and understand which option may be suitable for individual usage, growing teams, or organization-level execution.
              </p>
            </div>
            <Link
              to="/pricing"
              className="px-4 py-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100/30 rounded-sm"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Ready to Talk */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/40 rounded-sm p-8 lg:p-12 text-center space-y-6">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">Ready to talk?</h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Send your question, support request, demo enquiry, or feedback to TaskSetu. We will review it and respond with the next best step.
          </p>

          <div className="flex justify-center gap-4 pt-2">
            <a
              href="mailto:support@tasksetu.com"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl transition-all"
            >
              Email support@tasksetu.com
            </a>
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs"
            >
              Get started
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
