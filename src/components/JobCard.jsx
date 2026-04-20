import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { CompanyAvatar } from './Navbar';
import { formatDate } from '../utils/helpers';
import { useApplications } from '../hooks/useApplications';

function JobCard({ app, index = 0 }) {
  const navigate = useNavigate();
  const { deleteApplication, toggleBookmark } = useApplications();

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete application for ${app.company}?`)) {
      deleteApplication(app.id);
    }
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    toggleBookmark(app.id);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    navigate(`/applications/${app.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card p-5 cursor-pointer hover:border-violet-500/30 group transition-all duration-300"
      onClick={() => navigate(`/applications/${app.id}`)}
    >
      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <CompanyAvatar domain={app.domain} company={app.company} size="md" />
          <div className="min-w-0">
            <h3 className="text-white font-semibold text-sm leading-tight truncate group-hover:text-violet-300 transition-colors">
              {app.company}
            </h3>
            <p className="text-dark-400 text-xs mt-0.5 truncate">{app.role}</p>
          </div>
        </div>
        <StatusBadge status={app.status} />
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-dark-400 text-xs">
          <span>📍</span>
          <span>{app.location || '—'}</span>
          {app.platform && (
            <>
              <span className="text-dark-600">•</span>
              <span>{app.platform}</span>
            </>
          )}
        </div>
        {app.salaryRange && (
          <div className="flex items-center gap-2 text-dark-300 text-xs font-medium">
            <span>💰</span>
            <span>{app.salaryRange}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-dark-400 text-xs">
          <span>📅</span>
          <span>Applied {formatDate(app.appliedDate)}</span>
        </div>
        {app.interviewDate && (
          <div className="flex items-center gap-2 text-amber-400/80 text-xs">
            <span>🎙️</span>
            <span>Interview {formatDate(app.interviewDate)}</span>
          </div>
        )}
      </div>

      {/* Notes snippet */}
      {app.notes && (
        <p className="text-dark-400 text-xs bg-dark-900/50 rounded-lg px-3 py-2 mb-4 line-clamp-2">
          {app.notes}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-dark-700/50">
        <button
          onClick={handleEdit}
          className="btn-secondary text-xs px-3 py-1.5 flex-1 justify-center"
        >
          ✏️ Edit
        </button>
        <button
          onClick={handleBookmark}
          className={`w-9 h-9 flex items-center justify-center rounded-xl border transition-all duration-200 ${
            app.bookmarked
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
              : 'bg-dark-700 border-dark-600/50 text-dark-400 hover:text-amber-400'
          }`}
          title={app.bookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          {app.bookmarked ? '🔖' : '🔖'}
        </button>
        <button
          onClick={handleDelete}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-600/10 border border-red-500/20 text-red-400/70 hover:text-red-400 hover:bg-red-600/20 transition-all duration-200"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </motion.div>
  );
}

export default JobCard;
