import React from 'react';

export default function FilterBar({ activeCount, filter, setFilter, onClearCompleted, hasCompleted }) {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50/50 border-t border-gray-100 text-sm text-gray-500">
      <span className="font-medium">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>

      <div className="flex space-x-1">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-md capitalize transition-colors ${
              filter === f 
                ? 'bg-indigo-100 text-indigo-700 font-medium' 
                : 'hover:bg-gray-200 hover:text-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        className={`hover:text-red-600 transition-colors ${
          hasCompleted ? 'visible' : 'invisible'
        }`}
      >
        Clear completed
      </button>
    </div>
  );
}
