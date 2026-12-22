import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const SUBMENU_ICONS = {
  blog: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    </svg>
  ),
  insights: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3a6 6 0 00-3.75 10.688c.61.486 1.013 1.19 1.125 1.962l.125.85h5l.125-.85c.112-.772.515-1.476 1.125-1.962A6 6 0 0012 3z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 19.5h4.5M10.5 21.75h3" />
    </svg>
  ),
  about: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 18.75v-1.25a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 17.5v1.25M10 10.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 18.75v-1.25a3.5 3.5 0 00-2.5-3.35M15.5 3.65a3.5 3.5 0 010 6.7"
      />
    </svg>
  ),
  contact: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 12.25a7.25 7.25 0 01-7.25 7.25c-.97 0-1.894-.19-2.74-.536L4.5 20l1.036-4.51A7.213 7.213 0 014.5 12.25 7.25 7.25 0 0111.75 5h1A7.25 7.25 0 0120 12.25z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 11.25h7M8.5 14.25h4.5" />
    </svg>
  ),
};

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Features", path: "/features" },
  { name: "Use cases", path: "/usecases" },
  { name: "Pricing", path: "/pricing" },
  {
    name: "Resources",
    align: "left",
    dropdown: [
      {
        name: "Blog",
        description: "Tips for managing your team",
        path: "/blog",
        icon: "blog",
        iconBg: "bg-indigo-50 text-indigo-600",
      },
      {
        name: "Insights",
        description: "The Psychology of Work",
        path: "/insight/thepsychologyofwork",
        matchPath: "/insight",
        icon: "insights",
        iconBg: "bg-emerald-50 text-emerald-600",
      },
    ],
  },
  {
    name: "Company",
    align: "right",
    dropdown: [
      {
        name: "About Us",
        description: "Get to know TaskSetu",
        path: "/about",
        icon: "about",
        iconBg: "bg-indigo-50 text-indigo-600",
      },
      {
        name: "Contact Us",
        description: "Talk to our team",
        path: "/contact",
        icon: "contact",
        iconBg: "bg-emerald-50 text-emerald-600",
      },
    ],
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setActiveDropdown(null);
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isActive = (path) => {
    if (!path || path === "#") return false;
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const isDropdownActive = (dropdown) =>
    dropdown.some((item) => isActive(item.matchPath || item.path));

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full glass border-b border-slate-200/80">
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
            {NAV_LINKS.map((link) =>
              link.dropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={activeDropdown === link.name}
                    aria-haspopup="true"
                    onClick={() =>
                      setActiveDropdown((prev) =>
                        prev === link.name ? null : link.name
                      )
                    }
                    className={`px-3 py-2 rounded-sm text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                      activeDropdown === link.name || isDropdownActive(link.dropdown)
                        ? "text-indigo-600 bg-indigo-50/70"
                        : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === link.name
                          ? "rotate-180 text-indigo-600"
                          : isDropdownActive(link.dropdown)
                          ? "text-indigo-600"
                          : "text-slate-400"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Submenu Card */}
                  <div
                    className={`absolute ${
                      link.align === "right" ? "right-0" : "left-0"
                    } top-full pt-2.5 w-72 transition-all duration-200 ease-out z-50 transform origin-top ${
                      activeDropdown === link.name
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="bg-white border border-slate-100 rounded-sm shadow-xl shadow-slate-900/5 p-2 space-y-1">
                      {link.dropdown.map((sublink) => {
                        const subActive = isActive(sublink.matchPath || sublink.path);
                        return (
                          <Link
                            key={sublink.name}
                            to={sublink.path}
                            onClick={() => setActiveDropdown(null)}
                            className={`flex items-center gap-3.5 p-2.5 rounded-sm transition-colors duration-150 group ${
                              subActive ? "bg-indigo-50/60" : "hover:bg-slate-50"
                            }`}
                          >
                            <span
                              className={`w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 transition-transform duration-150 group-hover:scale-105 ${sublink.iconBg}`}
                            >
                              {SUBMENU_ICONS[sublink.icon]}
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`text-sm font-bold leading-tight ${
                                  subActive
                                    ? "text-indigo-600"
                                    : "text-slate-900 group-hover:text-indigo-600"
                                }`}
                              >
                                {sublink.name}
                              </div>
                              <div className="text-xs font-medium text-slate-500 mt-0.5 leading-snug">
                                {sublink.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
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
            )}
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
          <div className="px-3 pt-2 pb-4 space-y-1">
            {NAV_LINKS.map((link) =>
              link.dropdown ? (
                <div key={link.name} className="space-y-1.5 py-0.5">
                  <button
                    type="button"
                    aria-expanded={mobileDropdown === link.name}
                    onClick={() =>
                      setMobileDropdown((prev) =>
                        prev === link.name ? null : link.name
                      )
                    }
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-sm text-base font-semibold transition-colors ${
                      mobileDropdown === link.name || isDropdownActive(link.dropdown)
                        ? "text-indigo-600 bg-indigo-50/60"
                        : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50"
                    }`}
                  >
                    <span>{link.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileDropdown === link.name
                          ? "rotate-180 text-indigo-600"
                          : "text-slate-400"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {mobileDropdown === link.name && (
                    <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-2 space-y-1">
                      {link.dropdown.map((sublink) => {
                        const subActive = isActive(sublink.matchPath || sublink.path);
                        return (
                          <Link
                            key={sublink.name}
                            to={sublink.path}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 p-2.5 rounded-sm transition-colors ${
                              subActive ? "bg-indigo-50/60" : "hover:bg-slate-50"
                            }`}
                          >
                            <span
                              className={`w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 ${sublink.iconBg}`}
                            >
                              {SUBMENU_ICONS[sublink.icon]}
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`text-sm font-bold leading-tight ${
                                  subActive ? "text-indigo-600" : "text-slate-900"
                                }`}
                              >
                                {sublink.name}
                              </div>
                              <div className="text-xs font-medium text-slate-500 mt-0.5 leading-snug">
                                {sublink.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-3 rounded-sm text-base font-semibold ${
                    isActive(link.path)
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
            <a
              href="https://tasksetu.app/login"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block py-2 px-3 rounded-sm text-base font-semibold text-slate-600 hover:text-indigo-600 hover:bg-slate-50"
            >
              Login
            </a>
            <div className="pt-3 px-1">
              <a
                href="https://tasksetu.app/register"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center h-9 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-sm shadow-sm"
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
