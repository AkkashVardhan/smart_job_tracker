import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import { useDebounce } from '../hooks/useDebounce';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import EmptyState from '../components/EmptyState';
import { sortApplications, STATUSES } from '../utils/helpers';

const PIPELINE_TABS = ['All', ...STATUSES];

const initialFilters = {
  status: '',
  platform: '',
  location: '',
  sortBy: 'date-desc',
};

function Applications() {
  const { applications, bookmarkedApps } = useApplications();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(initialFilters);
  const [activeTab, setActiveTab] = useState('All');
  const [showBookmarks, setShowBookmarks] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 500);

  const filtered = useMemo(() => {
    let apps = showBookmarks ? bookmarkedApps : applications;

    // Pipeline tab filter
    if (activeTab !== 'All') {
      apps = apps.filter((a) => a.status === activeTab);
    }

    // Search
    if (debouncedSearch) {
      const term = debouncedSearch.toLowerCase();
      apps = apps.filter(
        (a) =>
          a.company.toLowerCase().includes(term) ||
          a.role.toLowerCase().includes(term)
      );
    }

    // Dropdown filters
    if (filters.status) apps = apps.filter((a) => a.status === filters.status);
    if (filters.platform) apps = apps.filter((a) => a.platform === filters.platform);
    if (filters.location) apps = apps.filter((a) => a.location === filters.location);

    // Sort
    return sortApplications(apps, filters.sortBy);
  }, [applications, bookmarkedApps, debouncedSearch, filters, activeTab, showBookmarks]);

  const tabCounts = useMemo(() => {
    const base = showBookmarks ? bookmarkedApps : applications;
    const counts = { All: base.length };
    STATUSES.forEach((s) => {
      counts[s] = base.filter((a) => a.status === s).length;
    });
    return counts;
  }, [applications, bookmarkedApps, showBookmarks]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Applications</h1>
          <p className="text-dark-400 text-sm mt-1">{applications.length} total applications tracked</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setShowBookmarks(!showBookmarks); setActiveTab('All'); }}
            className={`btn-secondary text-sm ${showBookmarks ? 'border-amber-500/50 text-amber-400' : ''}`}
          >
            🔖 {showBookmarks ? 'All Jobs' : `Bookmarks (${bookmarkedApps.length})`}
          </button>
          <Link to="/applications/new" className="btn-primary text-sm">
            + New Application
          </Link>
        </div>
      </motion.div>

      {/* Search + Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 space-y-3"
      >
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <Filters filters={filters} setFilters={setFilters} />
      </motion.div>

      {/* Pipeline Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
      >
        {PIPELINE_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pipeline-tab flex items-center gap-2 ${
              activeTab === tab ? 'pipeline-tab-active' : 'pipeline-tab-inactive'
            }`}
          >
            {tab}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              activeTab === tab ? 'bg-white/20' : 'bg-dark-700 text-dark-400'
            }`}>
              {tabCounts[tab] || 0}
            </span>
          </button>
        ))}
      </motion.div>

      {/* Results */}
      {showBookmarks && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-amber-400/80 text-sm"
        >
          <span>🔖</span>
          <span>Showing bookmarked applications</span>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <EmptyState
            key="empty"
            title={debouncedSearch ? 'No results found' : 'No applications yet'}
            description={
              debouncedSearch
                ? `No applications match "${debouncedSearch}". Try a different search term.`
                : 'Start tracking your job search by adding your first application.'
            }
            ctaLabel={debouncedSearch ? undefined : '+ Add Application'}
            ctaLink="/applications/new"
            icon={debouncedSearch ? '🔍' : '📭'}
          />
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          >
            {filtered.map((app, i) => (
              <JobCard key={app.id} app={app} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result count */}
      {filtered.length > 0 && (
        <p className="text-dark-500 text-xs text-center pb-4">
          Showing {filtered.length} of {applications.length} applications
        </p>
      )}
    </div>
  );
}

export default Applications;
