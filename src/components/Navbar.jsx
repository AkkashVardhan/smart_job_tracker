import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApplications } from '../hooks/useApplications';

const navItems = [
  { label: 'Dashboard',    path: '/dashboard',      icon: '🏠' },
  { label: 'Applications', path: '/applications',   icon: '📋' },
  { label: 'Analytics',   path: '/analytics',      icon: '📊' },
];

function Navbar() {
  const location = useLocation();
  const { stats, bookmarkedApps } = useApplications();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <>
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-dark-900 border-r border-dark-700/50 fixed top-0 left-0 z-40">
        {/* Logo */}
        <div className="p-6 border-b border-dark-700/50">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center shadow-lg shadow-violet-900/40">
              <span className="text-white text-lg">💼</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-none">JobTracker</p>
              <p className="text-dark-400 text-xs mt-0.5">Smart Pipeline</p>
            </div>
          </Link>
        </div>

        {/* Stats strip */}
        <div className="px-4 py-4 border-b border-dark-700/50">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-dark-800/60 rounded-xl p-3 text-center">
              <p className="text-violet-400 font-bold text-lg leading-none">{stats.total}</p>
              <p className="text-dark-400 text-xs mt-1">Total</p>
            </div>
            <div className="bg-dark-800/60 rounded-xl p-3 text-center">
              <p className="text-emerald-400 font-bold text-lg leading-none">{stats.offers}</p>
              <p className="text-dark-400 text-xs mt-1">Offers</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={isActive(item.path) ? 'nav-link-active' : 'nav-link'}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
              {item.path === '/applications' && (
                <span className="ml-auto text-xs bg-dark-700 text-dark-300 px-2 py-0.5 rounded-full">
                  {stats.total}
                </span>
              )}
            </Link>
          ))}

          {bookmarkedApps.length > 0 && (
            <div className="pt-4">
              <p className="text-dark-500 text-xs font-semibold uppercase tracking-wider px-4 mb-2">
                Bookmarked
              </p>
              {bookmarkedApps.slice(0, 3).map((app) => (
                <Link
                  key={app.id}
                  to={`/applications/${app.id}`}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-xl hover:bg-dark-700/50 transition-colors group"
                >
                  <CompanyAvatar domain={app.domain} company={app.company} size="sm" />
                  <div className="min-w-0">
                    <p className="text-dark-300 text-xs font-medium truncate group-hover:text-white transition-colors">
                      {app.company}
                    </p>
                    <p className="text-dark-500 text-xs truncate">{app.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700/50">
          <Link
            to="/applications/new"
            className="btn-primary w-full justify-center"
          >
            <span>+</span>
            <span>Add Application</span>
          </Link>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-dark-900/95 backdrop-blur border-b border-dark-700/50 px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center">
            <span className="text-white text-sm">💼</span>
          </div>
          <span className="text-white font-bold text-sm">JobTracker</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/applications/new" className="btn-primary text-xs px-3 py-1.5">
            + Add
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-dark-800 border border-dark-700/50"
          >
            <span className={`w-5 h-0.5 bg-dark-300 transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-dark-300 transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-dark-300 transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed top-[57px] left-0 right-0 z-40 bg-dark-900/98 backdrop-blur border-b border-dark-700/50 p-4 space-y-1"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={isActive(item.path) ? 'nav-link-active flex' : 'nav-link flex'}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Reusable company avatar with Clearbit logo + fallback
export function CompanyAvatar({ domain, company, size = 'md' }) {
  const [imgError, setImgError] = useState(false);
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-base' };
  const initial = company ? company[0].toUpperCase() : '?';

  if (imgError || !domain) {
    return (
      <div className={`${sizes[size]} rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 flex items-center justify-center font-bold text-white flex-shrink-0`}>
        {initial}
      </div>
    );
  }

  return (
    <img
      src={`https://logo.clearbit.com/${domain}`}
      alt={company}
      onError={() => setImgError(true)}
      className={`${sizes[size]} rounded-xl object-contain bg-white p-0.5 flex-shrink-0`}
    />
  );
}

export default Navbar;
