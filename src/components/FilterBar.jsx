import React from 'react';

export default function FilterBar({ activeCount, filter, setFilter, onClearCompleted, hasCompleted }) {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-black border-t-4 border-neon-green text-[10px] font-retro text-neon-green gap-4">
      <span className="text-neon-pink">
        {activeCount} LIVES LEFT
      </span>

      <div className="flex space-x-2">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-2 border-2 uppercase transition-all ${
              filter === f 
                ? 'border-neon-green bg-neon-green text-black shadow-[0_0_5px_#39ff14]' 
                : 'border-transparent text-neon-green hover:border-neon-green'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        className={`px-3 py-2 border-2 border-transparent hover:border-neon-pink text-neon-pink transition-colors uppercase ${
          hasCompleted ? 'visible' : 'invisible'
        }`}
      >
        GAME OVER
      </button>
    </div>
  );
}
