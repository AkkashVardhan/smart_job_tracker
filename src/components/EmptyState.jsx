import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function EmptyState({ title = 'No applications found', description, ctaLabel, ctaLink, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
    >
      <div className="w-24 h-24 rounded-3xl bg-dark-800/60 border border-dark-700/50 flex items-center justify-center mb-6 text-4xl">
        {icon || '📭'}
      </div>
      <h3 className="text-xl font-semibold text-dark-200 mb-2">{title}</h3>
      {description && (
        <p className="text-dark-400 text-sm max-w-sm mb-6">{description}</p>
      )}
      {ctaLabel && ctaLink && (
        <Link to={ctaLink} className="btn-primary">
          {ctaLabel}
        </Link>
      )}
    </motion.div>
  );
}

export default EmptyState;
