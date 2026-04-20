import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import StatusPieChart from '../components/Charts/StatusPieChart';
import MonthlyLineChart from '../components/Charts/MonthlyLineChart';
import JobCard from '../components/JobCard';
import { CompanyAvatar } from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/helpers';

const statConfig = [
  { key: 'total',        label: 'Total Applications', icon: '📋', color: 'from-violet-600 to-violet-800', textColor: 'text-violet-400' },
  { key: 'interviewing', label: 'Interviewing',        icon: '🎙️', color: 'from-amber-500 to-amber-700',  textColor: 'text-amber-400' },
  { key: 'offers',       label: 'Offers Received',     icon: '🎉', color: 'from-emerald-500 to-emerald-700',textColor: 'text-emerald-400' },
  { key: 'rejected',     label: 'Rejected',            icon: '❌', color: 'from-red-500 to-red-700',      textColor: 'text-red-400' },
];

function StatCard({ config, value, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass-card p-6 hover:border-violet-500/30 transition-all duration-300 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-lg text-lg`}>
          {config.icon}
        </div>
        <span className={`text-3xl font-extrabold ${config.textColor}`}>{value}</span>
      </div>
      <p className="text-dark-400 text-sm font-medium">{config.label}</p>
    </motion.div>
  );
}

function Dashboard() {
  const { applications, stats, bookmarkedApps } = useApplications();

  const recentApps = [...applications]
    .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-dark-400 text-sm mt-1">
            Your job search at a glance · {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Link to="/applications/new" className="btn-primary">
          + New Application
        </Link>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statConfig.map((config, i) => (
          <StatCard key={config.key} config={config} value={stats[config.key]} index={i} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="text-white font-semibold mb-1">Status Distribution</h2>
          <p className="text-dark-400 text-xs mb-4">Breakdown of application stages</p>
          <StatusPieChart applications={applications} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-6"
        >
          <h2 className="text-white font-semibold mb-1">Monthly Activity</h2>
          <p className="text-dark-400 text-xs mb-4">Applications submitted over time</p>
          <MonthlyLineChart applications={applications} />
        </motion.div>
      </div>

      {/* Bottom row: Recent + Bookmarked */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Recent Applications</h2>
            <Link to="/applications" className="text-violet-400 text-xs hover:text-violet-300 transition-colors">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {recentApps.map((app) => (
              <Link
                key={app.id}
                to={`/applications/${app.id}`}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-700/50 transition-all group"
              >
                <CompanyAvatar domain={app.domain} company={app.company} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-dark-200 text-sm font-medium truncate group-hover:text-white transition-colors">
                    {app.company}
                  </p>
                  <p className="text-dark-400 text-xs truncate">{app.role}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-dark-500 text-xs hidden sm:block">{formatDate(app.appliedDate)}</span>
                  <StatusBadge status={app.status} />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Bookmarked */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">🔖 Bookmarked</h2>
            <span className="text-dark-400 text-xs">{bookmarkedApps.length} saved</span>
          </div>
          {bookmarkedApps.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-4xl mb-3">🔖</p>
              <p className="text-dark-400 text-sm">No bookmarks yet</p>
              <p className="text-dark-500 text-xs mt-1">Click the bookmark icon on any job card</p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedApps.slice(0, 5).map((app) => (
                <Link
                  key={app.id}
                  to={`/applications/${app.id}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-dark-700/50 transition-all group"
                >
                  <CompanyAvatar domain={app.domain} company={app.company} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-dark-200 text-xs font-medium truncate group-hover:text-white">
                      {app.company}
                    </p>
                    <p className="text-dark-500 text-xs truncate">{app.role}</p>
                  </div>
                  <StatusBadge status={app.status} />
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Progress bar section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <h2 className="text-white font-semibold mb-4">Pipeline Progress</h2>
        <div className="space-y-4">
          {[
            { label: 'Applied',      count: stats.applied,      color: 'bg-blue-500',    pct: stats.total ? (stats.applied / stats.total) * 100 : 0 },
            { label: 'Interviewing', count: stats.interviewing, color: 'bg-amber-500',   pct: stats.total ? (stats.interviewing / stats.total) * 100 : 0 },
            { label: 'Offer',        count: stats.offers,       color: 'bg-emerald-500', pct: stats.total ? (stats.offers / stats.total) * 100 : 0 },
            { label: 'Rejected',     count: stats.rejected,     color: 'bg-red-500',     pct: stats.total ? (stats.rejected / stats.total) * 100 : 0 },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-dark-300 text-sm">{item.label}</span>
                <span className="text-dark-400 text-xs">{item.count} ({Math.round(item.pct)}%)</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Dashboard;
