import React from 'react';
import { motion } from 'framer-motion';
import { useApplications } from '../hooks/useApplications';
import StatusPieChart from '../components/Charts/StatusPieChart';
import MonthlyLineChart from '../components/Charts/MonthlyLineChart';
import StatusBadge from '../components/StatusBadge';
import { CompanyAvatar } from '../components/Navbar';
import { formatDate, STATUSES, STATUS_COLORS } from '../utils/helpers';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

const BAR_COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444'];

const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm">
        <p className="text-dark-300 text-xs mb-1">{label}</p>
        <p className="text-violet-400 font-semibold">{payload[0].value} applications</p>
      </div>
    );
  }
  return null;
};

function Analytics() {
  const { applications, stats, bookmarkedApps } = useApplications();

  const statusData = STATUSES.map((s, i) => ({
    status: s,
    count: applications.filter((a) => a.status === s).length,
    color: BAR_COLORS[i],
  }));

  const platformMap = {};
  applications.forEach((a) => {
    if (a.platform) platformMap[a.platform] = (platformMap[a.platform] || 0) + 1;
  });
  const platformData = Object.entries(platformMap)
    .map(([platform, count]) => ({ platform, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const successRate = stats.total > 0
    ? Math.round(((stats.offers) / stats.total) * 100)
    : 0;

  const interviewRate = stats.total > 0
    ? Math.round(((stats.interviewing + stats.offers) / stats.total) * 100)
    : 0;

  const topCompanies = applications
    .filter((a) => a.status === 'Offer' || a.status === 'Interviewing')
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-dark-400 text-sm mt-1">Deep insights into your job search performance</p>
      </motion.div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Applied',    value: stats.total,        icon: '📋', color: 'text-violet-400' },
          { label: 'Success Rate',     value: `${successRate}%`,  icon: '🏆', color: 'text-emerald-400' },
          { label: 'Interview Rate',   value: `${interviewRate}%`,icon: '🎙️', color: 'text-amber-400' },
          { label: 'Bookmarked',       value: bookmarkedApps.length, icon: '🔖', color: 'text-blue-400' },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-5 text-center"
          >
            <p className="text-3xl mb-2">{kpi.icon}</p>
            <p className={`text-3xl font-extrabold ${kpi.color}`}>{kpi.value}</p>
            <p className="text-dark-400 text-xs mt-1">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="text-white font-semibold mb-1">Status Distribution</h2>
          <p className="text-dark-400 text-xs mb-4">Applications by current pipeline stage</p>
          <StatusPieChart applications={applications} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-6"
        >
          <h2 className="text-white font-semibold mb-1">Applications by Status</h2>
          <p className="text-dark-400 text-xs mb-4">Bar chart comparison</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={statusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="status" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Monthly trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <h2 className="text-white font-semibold mb-1">Monthly Application Trend</h2>
        <p className="text-dark-400 text-xs mb-4">How many applications you've submitted each month</p>
        <MonthlyLineChart applications={applications} />
      </motion.div>

      {/* Platform breakdown + Top opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-6"
        >
          <h2 className="text-white font-semibold mb-4">Top Platforms</h2>
          {platformData.length === 0 ? (
            <p className="text-dark-400 text-sm">No platform data yet.</p>
          ) : (
            <div className="space-y-3">
              {platformData.map((p, i) => (
                <div key={p.platform}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-dark-300 text-sm">{p.platform}</span>
                    <span className="text-dark-400 text-xs">{p.count} apps</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(p.count / applications.length) * 100}%` }}
                      transition={{ duration: 0.7, delay: 0.5 + i * 0.05 }}
                      className="h-full bg-violet-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Top opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h2 className="text-white font-semibold mb-4">🌟 Active Opportunities</h2>
          {topCompanies.length === 0 ? (
            <p className="text-dark-400 text-sm">No active interviews or offers yet. Keep applying!</p>
          ) : (
            <div className="space-y-3">
              {topCompanies.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/50"
                >
                  <CompanyAvatar domain={app.domain} company={app.company} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-dark-200 text-sm font-medium truncate">{app.company}</p>
                    <p className="text-dark-400 text-xs truncate">{app.role}</p>
                    {app.salaryRange && (
                      <p className="text-emerald-400/80 text-xs">{app.salaryRange}</p>
                    )}
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Status breakdown table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="glass-card p-6"
      >
        <h2 className="text-white font-semibold mb-4">Summary Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700/50">
                <th className="text-left text-dark-400 font-medium py-3 pr-6">Status</th>
                <th className="text-right text-dark-400 font-medium py-3 pr-6">Count</th>
                <th className="text-right text-dark-400 font-medium py-3 pr-6">Share</th>
                <th className="text-left text-dark-400 font-medium py-3">Distribution</th>
              </tr>
            </thead>
            <tbody>
              {statusData.map((row) => (
                <tr key={row.status} className="border-b border-dark-800/50 hover:bg-dark-800/40 transition-colors">
                  <td className="py-3 pr-6">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="py-3 pr-6 text-right text-dark-200 font-semibold">{row.count}</td>
                  <td className="py-3 pr-6 text-right text-dark-400">
                    {stats.total ? Math.round((row.count / stats.total) * 100) : 0}%
                  </td>
                  <td className="py-3">
                    <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden w-24">
                      <div
                        style={{
                          width: stats.total ? `${(row.count / stats.total) * 100}%` : '0%',
                          backgroundColor: row.color,
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

export default Analytics;
