import React, { useState } from 'react';

export default function MapSelector({ maps, currentMapId, setCurrentMapId, onAddMap }) {
  const [newMapName, setNewMapName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMapName.trim()) {
      onAddMap(newMapName.trim().toUpperCase());
      setNewMapName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="retro-panel flex flex-col gap-4">
      <h2 className="font-retro text-sm text-neon-pink border-b-2 border-neon-pink pb-2">SELECT MAP</h2>
      <div className="flex flex-col gap-2">
        {maps.map(map => (
          <button
            key={map.id}
            onClick={() => setCurrentMapId(map.id)}
            className={`font-retro text-xs p-2 text-left border-2 transition-all ${
              currentMapId === map.id 
                ? 'border-neon-green bg-neon-green text-black shadow-retro-sm' 
                : 'border-transparent hover:border-neon-green text-neon-green'
            }`}
          >
            &gt; {map.name}
          </button>
        ))}
      </div>

      {isAdding ? (
        <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-2">
          <input
            type="text"
            value={newMapName}
            onChange={(e) => setNewMapName(e.target.value)}
            placeholder="ENTER MAP NAME"
            className="font-mono text-base bg-black border-2 border-neon-pink text-neon-pink p-2 outline-none uppercase"
            autoFocus
          />
          <div className="flex gap-2">
            <button type="submit" className="retro-btn flex-1 py-1">ADD</button>
            <button type="button" onClick={() => setIsAdding(false)} className="retro-btn-pink flex-1 py-1">X</button>
          </div>
        </form>
      ) : (
        <button 
          onClick={() => setIsAdding(true)}
          className="retro-btn-pink mt-2 w-full text-center"
        >
          + NEW MAP
        </button>
      )}
    </div>
  );
}
