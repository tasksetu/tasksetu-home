import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Use cases", path: "/usecases" },
    { name: "Blog", path: "/blog" },
    { 
      name: "Insight", 
      dropdown: [
        { name: "The Psychology of Work", path: "/insight/thepsychologyofwork" },
        // { name: "Productivity Guides", path: "#" },
        // { name: "Templates", path: "#" },
        // { name: "Success Stories (future)", path: "#" },
      ] 
    },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => {
    if (!path || path === "#") return false;
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-slate-200/80">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="flex items-center gap-2.5 font-outfit text-xl font-extrabold tracking-tight text-indigo-600 hover:opacity-90 transition-opacity"
            >
              <span className="w-9 h-9 rounded-sm bg-gradient-to-br from-indigo-600 to-teal-500 text-white flex items-center justify-center text-sm font-black shadow-sm shadow-indigo-200">
                TS
              </span>
              <span>Tasksetu</span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div 
                  key={link.name} 
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`px-3 py-2 rounded-sm text-sm font-semibold transition-all duration-200 flex items-center gap-1 cursor-default ${
                      activeDropdown === link.name ? "text-indigo-600 bg-slate-50" : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                    <svg className={`w-4 h-4 transition-colors ${activeDropdown === link.name ? "text-indigo-600" : "text-slate-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className={`absolute left-0 mt-0 pt-2 w-56 transition-all duration-200 ease-in-out z-50 transform origin-top ${activeDropdown === link.name ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-1"}`}>
                    <div className="bg-white border border-slate-100 rounded-sm shadow-lg py-2">
                      {link.dropdown.map((sublink) => (
                        <Link
                          key={sublink.name}
                          to={sublink.path}
                          onClick={() => setActiveDropdown(null)}
                          className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-colors"
                        >
                          {sublink.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-sm text-sm font-semibold transition-all duration-200 ${
                    isActive(link.path)
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* CTA Buttons (Login & Get Started) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://tasksetu.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 px-4 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-sm shadow-sm hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
            >
              Login
            </a>
            <a
              href="https://tasksetu.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-sm hover:shadow-md hover:translate-y-[-1px] transition-all duration-200 items-center justify-center"
            >
              Get started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-sm text-slate-500 hover:text-indigo-600 hover:bg-slate-50 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-lg"
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.name} className="space-y-1 mb-2">
                  <div className="block px-3 py-2 text-base font-semibold text-slate-900">
                    {link.name}
                  </div>
                  <div className="pl-4 space-y-1 border-l-2 border-slate-100 ml-3">
                    {link.dropdown.map((sublink) => (
                      <Link
                        key={sublink.name}
                        to={sublink.path}
                        onClick={() => setIsOpen(false)}
                        className={`block py-2 px-3 rounded-sm text-sm font-medium ${
                          isActive(sublink.path)
                            ? "bg-indigo-50 text-indigo-600"
                            : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                        }`}
                      >
                        {sublink.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block h-8 px-3 rounded-sm text-base font-semibold ${
                    isActive(link.path)
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
            <a
              href="https://tasksetu.app/login"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="inline-flex block h-8 px-3 rounded-sm text-base font-semibold text-slate-600 hover:text-indigo-600 hover:bg-slate-50 items-center justify-center"
            >
              Login
            </a>
            <div className="pt-4 pb-2 px-3">
              <a
                href="https://tasksetu.app/register"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-sm"
              >
                Get started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
