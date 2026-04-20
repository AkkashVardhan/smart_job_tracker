import React from 'react';
import { STATUSES, PLATFORMS, LOCATION_TYPES } from '../utils/helpers';

function Filters({ filters, setFilters }) {
  const update = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setFilters({ status: '', platform: '', location: '', sortBy: 'date-desc' });
  };

  const hasActive = filters.status || filters.platform || filters.location;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Status filter */}
      <select
        value={filters.status}
        onChange={(e) => update('status', e.target.value)}
        className="input-field w-auto text-sm py-2"
      >
        <option value="">All Statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      {/* Platform filter */}
      <select
        value={filters.platform}
        onChange={(e) => update('platform', e.target.value)}
        className="input-field w-auto text-sm py-2"
      >
        <option value="">All Platforms</option>
        {PLATFORMS.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>

      {/* Location filter */}
      <select
        value={filters.location}
        onChange={(e) => update('location', e.target.value)}
        className="input-field w-auto text-sm py-2"
      >
        <option value="">All Locations</option>
        {LOCATION_TYPES.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={filters.sortBy}
        onChange={(e) => update('sortBy', e.target.value)}
        className="input-field w-auto text-sm py-2 border-violet-500/40"
      >
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="company">Company A–Z</option>
        <option value="salary-desc">Salary (High–Low)</option>
        <option value="salary-asc">Salary (Low–High)</option>
      </select>

      {/* Reset */}
      {hasActive && (
        <button
          onClick={reset}
          className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 rounded-lg px-3 py-2 transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

export default Filters;
