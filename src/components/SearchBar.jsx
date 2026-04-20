import React from 'react';
import { useDebounce } from '../hooks/useDebounce';

function SearchBar({ value, onChange, placeholder = 'Search by company or role...' }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 text-base pointer-events-none">
        🔍
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-10 pr-4"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200 transition-colors text-sm"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
