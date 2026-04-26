import React, { useState } from 'react';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text, dueDate);
      setText('');
      setDueDate('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="retro-panel mb-6">
      <div className="flex flex-col gap-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="INSERT COIN (ENTER TASK)"
          className="retro-input w-full"
          autoFocus
        />
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block font-retro text-[10px] text-neon-pink mb-2">TIME LIMIT (OPTIONAL)</label>
            <input 
              type="datetime-local" 
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="font-mono text-base bg-black border-2 border-neon-pink text-neon-pink p-2 w-full outline-none focus:bg-neon-pink focus:text-black transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={!text.trim()}
            className="retro-btn w-full sm:w-auto text-lg py-3 px-6 h-[72px]"
          >
            START
          </button>
        </div>
      </div>
    </form>
  );
}
