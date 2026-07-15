import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Logo and About */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 font-outfit text-xl font-bold tracking-tight text-white">
              <span className="inline-flex w-8 h-8 rounded-sm bg-gradient-to-br from-indigo-500 to-teal-400 text-white flex items-center justify-center text-xs font-black">
                TS
              </span>
              <span>TaskSetu</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              Simple task, follow-up, and accountability management for growing teams.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-200 tracking-wider uppercase mb-4">Navigation</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex flex-col items-start gap-2.5 text-sm">
                <Link to="/features" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Features</Link>
                <Link to="/usecases" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Use cases</Link>
                <Link to="/insight" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Insight</Link>
              </div>
              <div className="flex flex-col items-start gap-2.5 text-sm">
                <Link to="/pricing" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Pricing</Link>
                <Link to="/about" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">About</Link>
                <Link to="/contact" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Contact</Link>
              </div>
              <div className="flex flex-col items-start gap-2.5 text-sm col-span-2 sm:col-span-1">
                <a href="https://tasksetu.app/register" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Register</a>
                <a href="https://tasksetu.app/login" className="relative pb-0.5 hover:text-white transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">Login</a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal / Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} TaskSetu. Built for focused execution.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
