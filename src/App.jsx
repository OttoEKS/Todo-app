import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CheckSquare } from 'lucide-react';

import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  const [filter, setFilter] = useState('all'); // all, active, completed

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleAddTodo = (text) => {
    if (!text.trim()) return;
    const newTodo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEditTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setTodos((items) => {
        const oldIndex = items.findIndex(i => i.id === active.id);
        const newIndex = items.findIndex(i => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 py-10 px-4 flex justify-center">
      <div className="w-full max-w-2xl">
        <header className="mb-8 text-center flex items-center justify-center gap-3">
          <CheckSquare className="w-10 h-10 text-indigo-600" />
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Tasks</h1>
        </header>

        <main className="glass-panel rounded-2xl overflow-hidden flex flex-col shadow-2xl transition-all duration-300">
          <TodoInput onAdd={handleAddTodo} />
          
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <div className="flex-1 bg-white">
              {todos.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <p className="text-lg">No tasks yet. Add one above!</p>
                </div>
              ) : filteredTodos.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <p className="text-lg">No {filter} tasks found.</p>
                </div>
              ) : (
                <SortableContext
                  items={filteredTodos.map(t => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <TodoList 
                    todos={filteredTodos} 
                    onToggle={handleToggleTodo}
                    onDelete={handleDeleteTodo}
                    onEdit={handleEditTodo}
                  />
                </SortableContext>
              )}
            </div>
          </DndContext>

          {todos.length > 0 && (
            <FilterBar 
              activeCount={activeCount}
              filter={filter}
              setFilter={setFilter}
              onClearCompleted={handleClearCompleted}
              hasCompleted={todos.some(t => t.completed)}
            />
          )}
        </main>
        
        <p className="text-center text-sm text-gray-500 mt-8">
          Drag and drop to reorder list
        </p>
      </div>
    </div>
  );
}
