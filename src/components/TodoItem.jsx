import React, { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  const handleEditSubmit = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim());
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).toUpperCase();
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-4 p-4 border-b-2 border-neon-green bg-black transition-colors ${isDragging ? 'drag-overlay' : ''} ${todo.completed ? 'opacity-50' : ''}`}
    >
      <div 
        {...attributes} 
        {...listeners}
        className="cursor-grab active:cursor-grabbing font-mono text-neon-green hover:text-white transition-colors"
        title="Drag to reorder"
      >
        [::]
      </div>

      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-8 h-8 flex items-center justify-center font-retro text-sm border-2 transition-colors ${
          todo.completed 
            ? 'border-neon-green text-neon-green shadow-[0_0_10px_#39ff14]' 
            : 'border-neon-pink text-transparent hover:border-neon-green hover:text-neon-green'
        }`}
      >
        {todo.completed ? 'X' : ''}
      </button>

      <div className="flex-1 min-w-0 flex flex-col justify-center">
        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={handleKeyDown}
            className="w-full font-mono text-xl bg-black border-2 border-neon-cyan text-neon-cyan p-2 outline-none"
          />
        ) : (
          <span 
            onDoubleClick={() => setIsEditing(true)}
            className={`block truncate font-mono text-xl uppercase transition-colors cursor-text ${
              todo.completed ? 'text-gray-500 line-through' : 'text-neon-green'
            }`}
          >
            {todo.text}
          </span>
        )}
        {todo.dueDate && (
          <span className={`font-retro text-[10px] mt-2 ${isOverdue && !todo.completed ? 'text-red-500 animate-pulse' : 'text-neon-cyan'}`}>
            TIME LIMIT: {formatDueDate(todo.dueDate)}
          </span>
        )}
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 font-retro text-xs text-red-500 hover:text-red-400 p-2 border-2 border-transparent hover:border-red-500 transition-all"
        aria-label="Delete task"
      >
        DEL
      </button>
    </div>
  );
}
