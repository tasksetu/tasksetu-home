import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();

  const handleSameRouteScroll = (targetPath) => {
    if (pathname === targetPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Logo and About */}
          <div className="md:col-span-3 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 font-outfit text-xl font-bold tracking-tight text-white">
              <span className="inline-flex w-8 h-8 rounded-sm bg-gradient-to-br from-indigo-500 to-teal-400 text-white items-center justify-center text-xs font-black">
                TS
              </span>
              <span>TaskSetu</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              Simple task, follow-up, and accountability management for growing teams.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">Navigation</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-start gap-2.5 text-sm">
                <Link to="/features" onClick={() => handleSameRouteScroll('/features')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Features</Link>
                <Link to="/usecases" onClick={() => handleSameRouteScroll('/usecases')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Use cases</Link>
                <Link to="/blog" onClick={() => handleSameRouteScroll('/blog')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Blog</Link>
                <Link to="/insight" onClick={() => handleSameRouteScroll('/insight')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Insight</Link>
              </div>
              <div className="flex flex-col items-start gap-2.5 text-sm">
                <Link to="/pricing" onClick={() => handleSameRouteScroll('/pricing')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Pricing</Link>
                <Link to="/about" onClick={() => handleSameRouteScroll('/about')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">About</Link>
                <Link to="/contact" onClick={() => handleSameRouteScroll('/contact')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Contact Us</Link>
                <a href="https://tasksetu.app/register" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Register</a>
                <a href="https://tasksetu.app/login" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Login</a>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">Solutions</p>
            <div className="flex flex-col items-start gap-2.5 text-sm">
              <Link to="/task-tracking-application/" onClick={() => handleSameRouteScroll('/task-tracking-application/')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Task Tracking</Link>
              <Link to="/workflow-management-software/" onClick={() => handleSameRouteScroll('/workflow-management-software/')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Workflow Management</Link>
              <Link to="/employee-task-management-software/" onClick={() => handleSameRouteScroll('/employee-task-management-software/')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Employee Management</Link>
              <Link to="/team-task-management-software/" onClick={() => handleSameRouteScroll('/team-task-management-software/')} className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Team Management</Link>
            </div>
          </div>

          {/* Dedicated Contact Section */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Contact</p>
            <p className="text-xs leading-relaxed text-slate-400">
              Need a team demo, onboarding help, or have a question? Reach out to our team.
            </p>
            <div className="flex flex-col items-start gap-2.5 pt-1">
              <a
                href="mailto:support@tasksetu.com"
                className="text-xs font-medium text-slate-300 hover:text-teal-400 transition-colors"
              >
                support@tasksetu.com
              </a>
              <Link
                to="/contact"
                onClick={() => handleSameRouteScroll('/contact')}
                className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-sm shadow-sm transition-all items-center justify-center gap-1.5 cursor-pointer"
              >
                Contact Us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Legal / Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} TaskSetu. Built for focused execution.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" onClick={() => handleSameRouteScroll('/contact')} className="hover:text-white transition-colors">Contact Us</Link>
            <Link to="/privacy" onClick={() => handleSameRouteScroll('/privacy')} className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" onClick={() => handleSameRouteScroll('/terms')} className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
