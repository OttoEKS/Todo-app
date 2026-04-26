import React, { useState } from 'react';

export default function Calendar({ todos, selectedDate, setSelectedDate }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDayClick = (day) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    // adjust for timezone offset to get local string
    const offset = d.getTimezoneOffset() * 60000;
    const localISOTime = (new Date(d - offset)).toISOString().slice(0, 10);

    if (selectedDate === localISOTime) {
      setSelectedDate(null); // toggle off
    } else {
      setSelectedDate(localISOTime);
    }
  };

  const hasTodosOnDay = (day) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const offset = d.getTimezoneOffset() * 60000;
    const localISOTime = (new Date(d - offset)).toISOString().slice(0, 10);
    return todos.some(t => t.dueDate && t.dueDate.startsWith(localISOTime));
  };

  const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  return (
    <div className="retro-panel flex flex-col gap-4">
      <div className="flex justify-between items-center border-b-2 border-neon-green pb-2">
        <button onClick={handlePrevMonth} className="text-neon-pink hover:text-white">&lt;</button>
        <div className="font-retro text-sm text-center">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </div>
        <button onClick={handleNextMonth} className="text-neon-pink hover:text-white">&gt;</button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-center font-retro text-[10px] text-neon-cyan">
        <div>SU</div><div>MO</div><div>TU</div><div>WE</div><div>TH</div><div>FR</div><div>SA</div>
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-base">
        {blanks.map(b => <div key={`blank-${b}`} className="p-1"></div>)}
        {days.map(day => {
          const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
          const offset = d.getTimezoneOffset() * 60000;
          const localISOTime = (new Date(d - offset)).toISOString().slice(0, 10);
          
          const isSelected = selectedDate === localISOTime;
          const hasTask = hasTodosOnDay(day);
          
          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              className={`p-1 border-2 transition-all ${
                isSelected 
                  ? 'border-neon-pink bg-neon-pink text-black shadow-[0_0_10px_#ff007f]' 
                  : hasTask 
                    ? 'border-neon-cyan text-neon-cyan shadow-[0_0_5px_#00ffff]' 
                    : 'border-transparent hover:border-neon-green'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
