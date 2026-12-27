import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import ReactGA from 'react-ga4';
import usePageMeta from '../hooks/usePageMeta';

const getApiBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_BASE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/$/, '');

  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return 'http://localhost:5000';
  }

  return 'https://tasksetu.app';
};

const API_BASE_URL = getApiBaseUrl();

const submitContactInquiry = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data?.message || 'Failed to submit your inquiry. Please try again.');
    error.fieldErrors = data?.errors || null;
    throw error;
  }

  return data;
};

const INDUSTRIES = [
  'Information Technology & Software',
  'Manufacturing & Industrial',
  'Retail & E-Commerce',
  'Healthcare & Medical',
  'Financial Services & Accounting',
  'Consulting & Professional Services',
  'Marketing & Creative Agencies',
  'Real Estate & Construction',
  'Education & EdTech',
  'Logistics & Supply Chain',
  'Hospitality & Travel',
  'Non-Profit & NGO',
  'Other',
];

const INQUIRY_TOPICS = [
  {
    id: 'Product Demo',
    title: 'Team demos',
    desc: 'Exploring TaskSetu for your organization? Request a guided product walkthrough, team setup discussion, or use-case-based demo.',
  },
  {
    id: 'Onboarding Help',
    title: 'Onboarding help',
    desc: 'Need help setting up your team, roles, users, Process Builder workflows, forms, or recurring activities? We can guide you through it.',
  },
  {
    id: 'Billing & Plans',
    title: 'Billing and plans',
    desc: 'Ask questions about pricing, plan limits, paid seats, organization setup, subscription changes, or plan suitability for your team.',
  },
  {
    id: 'Product Support',
    title: 'Product support',
    desc: 'Get help with login, account access, task creation, recurring tasks, forms, approvals, notifications, or any issue in TaskSetu.',
  },
  {
    id: 'Feedback',
    title: 'Feedback and suggestions',
    desc: 'Share what is working, what feels confusing, or what you would like TaskSetu to improve. Product feedback helps us build better.',
  },
  {
    id: 'Partnership',
    title: 'Partnership enquiries',
    desc: 'Reach out for collaboration, integration, business partnership, or other professional enquiries related to TaskSetu.',
  },
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  companyName: '',
  employeeCount: '',
  industry: '',
  role: '',
  topic: 'Product Demo',
  description: '',
};

export default function Contact() {
  usePageMeta({
    title: 'Contact Us – Get in Touch with TaskSetu',
    description:
      'Contact TaskSetu for product enquiries, pricing questions, onboarding guidance and support. Get in touch with our team and find the help you need.',
    canonicalPath: '/contact',
  });

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formSectionRef = useRef(null);

  const contactMutation = useMutation({
    mutationFn: submitContactInquiry,
    onSuccess: (res, variables) => {
      ReactGA.event({
        category: 'Contact',
        action: 'contact_form_submit',
        label: variables.topic,
      });
      setSubmitError('');
      setSubmittedData(res?.data || variables);
    },
    onError: (err) => {
      if (err?.fieldErrors && typeof err.fieldErrors === 'object') {
        setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      }
      setSubmitError(
        err?.message || 'Could not reach the server. Please try again or email support@tasksetu.com.'
      );
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError('');
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleTopicSelect = (topicId, scrollToForm = false) => {
    setFormData((prev) => ({ ...prev, topic: topicId }));
    if (submittedData) {
      setSubmittedData(null);
    }
    if (scrollToForm && formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter a phone number.';
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Please enter your company name.';
    }

    if (!formData.industry) {
      newErrors.industry = 'Please select your industry.';
    }

    const empCount = Number(formData.employeeCount);
    if (!formData.employeeCount.toString().trim()) {
      newErrors.employeeCount = 'Please enter the number of employees.';
    } else if (Number.isNaN(empCount) || empCount < 1 || !Number.isInteger(empCount)) {
      newErrors.employeeCount = 'Please enter a valid whole number (1 or more).';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please provide a brief description of how we can help.';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Please write at least 10 characters so we can assist you better.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    contactMutation.mutate({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      companyName: formData.companyName.trim(),
      industry: formData.industry,
      employeeCount: Number(formData.employeeCount),
      role: formData.role.trim(),
      topic: formData.topic,
      description: formData.description.trim(),
    });
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitError('');
    setSubmittedData(null);
    contactMutation.reset();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('support@tasksetu.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = 'mailto:support@tasksetu.com';
    }
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(`[${data.topic}] Enquiry from ${data.companyName}`);
    const body = encodeURIComponent(
      [
        `Name: ${data.name}`,
        `Work Email: ${data.email}`,
        `Phone Number: ${data.phone}`,
        `Company Name: ${data.companyName}`,
        `Industry: ${data.industry}`,
        `Number of Employees: ${data.employeeCount}`,
        data.role ? `Role / Job Title: ${data.role}` : null,
        `Inquiry Topic: ${data.topic}`,
        '',
        'Description:',
        data.description,
      ]
        .filter((line) => line !== null)
        .join('\n')
    );
    return `mailto:support@tasksetu.com?subject=${subject}&body=${body}`;
  };

  const inputBaseClass =
    'w-full rounded-sm border bg-white text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none focus:ring-2';
  const getFieldClass = (fieldName, isMultiline = false) =>
    `${inputBaseClass} ${
      isMultiline ? 'px-3.5 py-2.5' : 'h-8 px-3 py-0'
    } ${
      errors[fieldName]
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
    }`;

  return (
    <div className="space-y-10 sm:space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-teal-50/30 to-white pt-12 pb-10 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-300/20 to-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute -bottom-12 right-1/5 w-80 h-80 bg-gradient-to-tr from-teal-200/20 to-indigo-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white/90 border border-indigo-100 text-xs font-semibold text-indigo-700 shadow-xs mb-5">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              Contact TaskSetu
            </span>
            <h1
              style={{ lineHeight: '1.1' }}
              className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-4"
            >
              Have a question about TaskSetu?{' '}
              <span className="block bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                Let’s talk about your team.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Share a few details about your company and workflow. Whether you want a personalized
              demo, onboarding guidance, or product support, we will respond with the right next step.
            </p>
            <div className="mt-8 flex flex-wrap justify-start gap-4">
              <button
                type="button"
                onClick={() =>
                  formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex h-9 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all items-center justify-center cursor-pointer"
              >
                Fill out the form
              </button>
              <Link
                to="/pricing"
                className="inline-flex h-9 px-5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs hover:translate-y-[-1px] transition-all items-center justify-center"
              >
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Contact Hub */}
      <section ref={formSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Channels & Value Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Direct Email Card */}
            <div className="bg-gradient-to-br from-indigo-50/70 to-teal-50/50 border border-indigo-100/60 rounded-sm p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Direct Communication
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-teal-50 border border-teal-200/60 text-[11px] font-semibold text-teal-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  Replies within 1 business day
                </span>
              </div>

              <div>
                <h2 className="font-outfit text-2xl font-bold text-slate-900 mb-2">
                  Prefer direct email?
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Reach our support, onboarding, and partnerships team through one central inbox.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="mailto:support@tasksetu.com"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white border border-slate-200 text-sm font-bold text-indigo-600 shadow-xs hover:shadow-sm hover:border-indigo-200 transition-all"
                >
                  <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  support@tasksetu.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-sm bg-white/80 hover:bg-white border border-slate-200 text-xs font-semibold text-slate-700 transition-all cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <span className="text-teal-600 font-bold">✓</span>
                      <span className="text-teal-700">Copied</span>
                    </>
                  ) : (
                    <span>Copy email</span>
                  )}
                </button>
              </div>
            </div>

            {/* Why teams reach out card */}
            <div className="flex-1 flex flex-col justify-between bg-white p-6 rounded-sm border border-slate-200/70 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300 space-y-4">
              <div>
                <h3 className="font-outfit text-lg font-bold text-slate-900 mb-1">
                  What happens after you reach out
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Every inquiry goes directly to our product & operations team—never an automated dead end.
                </p>
              </div>
              <ul className="space-y-3.5">
                {[
                  {
                    title: 'Tailored to your industry & team size',
                    detail: 'We prepare examples relevant to your workflows, approvals, and headcount.',
                  },
                  {
                    title: 'Process Builder & WhatsApp walkthrough',
                    detail: 'See how teams capture tasks via WhatsApp and automate SOPs in minutes.',
                  },
                  {
                    title: 'Clear plan & onboarding guidance',
                    detail: 'Get transparent recommendations across Free, Plan, Execute, or Optimize.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-sm bg-teal-50 border border-teal-100 text-teal-600 flex items-center justify-center text-xs font-bold">
                      ✓
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{item.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Start Callout */}
            <div className="bg-slate-900 text-slate-200 p-6 rounded-sm border border-slate-800 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-sm bg-gradient-to-br from-indigo-500 to-teal-400 text-white flex items-center justify-center text-[10px] font-black">
                  TS
                </span>
                <span className="font-outfit text-sm font-bold text-white">
                  Want to try TaskSetu right away?
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                You can start on our Free plan in under a minute and explore quick tasks, WhatsApp
                capture, and personal dashboards immediately.
              </p>
              <a
                href="https://tasksetu.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors"
              >
                Create free account <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 flex">
            <div className="w-full flex flex-col bg-white rounded-sm border border-slate-200/80 shadow-lg shadow-indigo-100/40 overflow-hidden">
              {/* Top Gradient Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500" />

              <div className="flex-1 flex flex-col p-6 sm:p-8">
                {submittedData ? (
                  /* Success Confirmation State */
                  <div className="space-y-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-sm bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center text-xl font-bold flex-shrink-0">
                        ✓
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-0.5 rounded-sm mb-2">
                          Inquiry Submitted
                        </span>
                        <h2 className="font-outfit text-2xl font-bold text-slate-900">
                          Thank you, {submittedData.name}!
                        </h2>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          We have received your inquiry for{' '}
                          <span className="font-semibold text-slate-800">{submittedData.companyName}</span>.
                          Our team will review your message and follow up at{' '}
                          <span className="font-semibold text-slate-800">{submittedData.email}</span>.
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200/70 rounded-sm p-5 space-y-3 text-xs">
                      <h3 className="font-outfit text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">
                        Submission Summary
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <span className="text-slate-400 block">Name</span>
                          <span className="font-semibold text-slate-800">{submittedData.name}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Work Email</span>
                          <span className="font-semibold text-slate-800">{submittedData.email}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Company Name</span>
                          <span className="font-semibold text-slate-800">{submittedData.companyName}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Phone Number</span>
                          <span className="font-semibold text-slate-800">{submittedData.phone}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Industry</span>
                          <span className="font-semibold text-slate-800">{submittedData.industry}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Number of Employees</span>
                          <span className="font-semibold text-slate-800">{submittedData.employeeCount}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Inquiry Topic</span>
                          <span className="font-semibold text-indigo-600">{submittedData.topic}</span>
                        </div>
                        {submittedData.role && (
                          <div>
                            <span className="text-slate-400 block">Role / Job Title</span>
                            <span className="font-semibold text-slate-800">{submittedData.role}</span>
                          </div>
                        )}
                      </div>
                      <div className="pt-2 border-t border-slate-200/80">
                        <span className="text-slate-400 block mb-1">Description</span>
                        <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                          {submittedData.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref(submittedData)}
                        className="inline-flex h-10 px-5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-md shadow-indigo-100 transition-all items-center justify-center gap-2"
                      >
                        Send via Email App
                        <span aria-hidden="true">→</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex h-10 px-5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-xs transition-all items-center justify-center cursor-pointer"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Contact Form */
                  <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                    <div className="border-b border-slate-100 pb-3">
                      <h2 className="font-outfit text-2xl font-bold text-slate-900">
                        Send us a message
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Fields marked with <span className="text-rose-500 font-semibold">*</span> are required.
                      </p>
                    </div>

                    {/* Inquiry Topic Pills (Optional added field) */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        What can we help you with?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_TOPICS.map((item) => {
                          const active = formData.topic === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleTopicSelect(item.id)}
                              className={`px-3 py-1.5 rounded-sm text-xs font-semibold border transition-all cursor-pointer ${
                                active
                                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                              }`}
                            >
                              {item.id}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Work Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g., Aarav Mehta"
                          autoComplete="name"
                          className={getFieldClass('name')}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Work Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          autoComplete="email"
                          className={getFieldClass('email')}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Company Name & Phone Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Company Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="e.g., Acme Operations Pvt. Ltd."
                          autoComplete="organization"
                          className={getFieldClass('companyName')}
                          aria-invalid={Boolean(errors.companyName)}
                        />
                        {errors.companyName && (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{errors.companyName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g., +91 98765 43210"
                          autoComplete="tel"
                          className={getFieldClass('phone')}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* Industry Dropdown & Number of Employees */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-industry" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Industry <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="contact-industry"
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            className={`${getFieldClass('industry')} appearance-none pr-9 ${
                              !formData.industry ? 'text-slate-400' : 'text-slate-900'
                            }`}
                            aria-invalid={Boolean(errors.industry)}
                          >
                            <option value="" disabled>
                              Select your industry
                            </option>
                            {INDUSTRIES.map((ind) => (
                              <option key={ind} value={ind} className="text-slate-900">
                                {ind}
                              </option>
                            ))}
                          </select>
                          <svg
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        {errors.industry && (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{errors.industry}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-employees" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Number of Employees <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="contact-employees"
                          type="number"
                          name="employeeCount"
                          min="1"
                          step="1"
                          value={formData.employeeCount}
                          onChange={handleChange}
                          placeholder="e.g., 25"
                          className={getFieldClass('employeeCount')}
                          aria-invalid={Boolean(errors.employeeCount)}
                        />
                        {errors.employeeCount ? (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{errors.employeeCount}</p>
                        ) : (
                          <p className="mt-1 text-[11px] text-slate-400">
                            Approximate team or organization size
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Optional Role / Job Title */}
                    <div>
                      <label htmlFor="contact-role" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Role / Job Title <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-role"
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        placeholder="e.g., Operations Manager, Founder, Team Lead"
                        autoComplete="organization-title"
                        className={getFieldClass('role')}
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="contact-description" className="block text-xs font-semibold text-slate-700">
                          Description <span className="text-rose-500">*</span>
                        </label>
                        <span className="text-[11px] text-slate-400">
                          {formData.description.length}/1000
                        </span>
                      </div>
                      <textarea
                        id="contact-description"
                        name="description"
                        rows={4}
                        maxLength={1000}
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Tell us about your team's tasks, follow-up challenges, or what you'd like to accomplish with TaskSetu..."
                        className={`${getFieldClass('description', true)} resize-y min-h-[110px]`}
                        aria-invalid={Boolean(errors.description)}
                      />
                      {errors.description && (
                        <p className="mt-1 text-xs text-rose-600 font-medium">{errors.description}</p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-sm border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                      >
                        {submitError}
                      </div>
                    )}

                    {/* Submit Footer */}
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        By submitting, you agree to our{' '}
                        <Link to="/privacy" className="text-indigo-600 hover:underline font-medium">
                          Privacy Policy
                        </Link>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={contactMutation.isPending}
                        className="inline-flex h-10 px-6 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 rounded-sm shadow-lg shadow-indigo-100 hover:shadow-xl hover:translate-y-[-1px] transition-all items-center justify-center gap-2 cursor-pointer"
                      >
                        {contactMutation.isPending ? 'Submitting...' : 'Submit Inquiry'}
                        {!contactMutation.isPending && <span aria-hidden="true">→</span>}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What you can contact us for */}
      <section className="bg-slate-50 border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              What you can contact us for
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Select any topic below to pre-fill your inquiry above, and we will route your request
              to the right person on our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INQUIRY_TOPICS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTopicSelect(item.id, true)}
                className="text-left bg-white p-6 rounded-sm border border-slate-200/60 shadow-xs border-l-4 border-l-indigo-600 hover:border-l-teal-500 hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-outfit text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs font-bold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    Select →
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Helpful Links Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-outfit text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Before you write to us
          </h2>
          <p className="text-slate-600 text-sm">
            If you are exploring TaskSetu for the first time, these pages may help you understand
            the product better before contacting us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-xs flex flex-col justify-between items-start border-l-4 border-l-indigo-600 hover:border-l-teal-500 transition-all duration-300">
            <div>
              <h3 className="font-outfit text-base font-bold text-slate-900 mb-2">Explore features</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">
                Understand TaskSetu’s core capabilities like quick tasks, regular tasks, recurring
                tasks, approvals, forms, dashboards, and reports.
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
                Review practical scenarios where TaskSetu can help individuals, managers, founders,
                and teams stay on top of daily execution.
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
                Compare plans and understand which option may be suitable for individual usage,
                growing teams, or organization-level execution.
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
    </div>
  );
}
