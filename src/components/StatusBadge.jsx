import React from 'react';
import { STATUS_COLORS } from '../utils/helpers';

function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] || STATUS_COLORS['Applied'];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${colors.bg} ${colors.text} ${colors.border}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
      {status}
    </span>
  );
}

export default StatusBadge;
