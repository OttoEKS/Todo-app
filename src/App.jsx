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

import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import Calendar from './components/Calendar';
import MapSelector from './components/MapSelector';

export default function App() {
  const [maps, setMaps] = useState(() => {
    const saved = localStorage.getItem('arcade_maps');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [{ id: 'm1', name: 'WORLD 1-1: GENERAL' }];
      }
    }
    return [{ id: 'm1', name: 'WORLD 1-1: GENERAL' }];
  });

  const [currentMapId, setCurrentMapId] = useState(maps[0]?.id || 'm1');

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('arcade_todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [filter, setFilter] = useState('all'); 
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    localStorage.setItem('arcade_todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('arcade_maps', JSON.stringify(maps));
  }, [maps]);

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

  const handleAddMap = (name) => {
    const newMap = { id: crypto.randomUUID(), name };
    setMaps([...maps, newMap]);
    setCurrentMapId(newMap.id);
  };

  const handleAddTodo = (text, dueDate) => {
    if (!text.trim()) return;
    const newTodo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      mapId: currentMapId,
      dueDate: dueDate || null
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
    setTodos(todos.filter(todo => !(todo.completed && todo.mapId === currentMapId)));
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

  const mapTodos = todos.filter(t => t.mapId === currentMapId || (!t.mapId && currentMapId === maps[0]?.id));

  const filteredTodos = mapTodos.filter(todo => {
    if (selectedDate && (!todo.dueDate || !todo.dueDate.startsWith(selectedDate))) return false;
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = mapTodos.filter(todo => !todo.completed).length;

  return (
    <div className="min-h-screen scanlines p-4 lg:p-8 flex justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-8 z-10 relative">
          <header className="text-center retro-panel border-neon-cyan shadow-retro-cyan">
            <h1 className="text-2xl font-retro text-neon-cyan mb-2">ARCADE TO-DO</h1>
            <p className="text-[10px] font-retro text-white">PLAYER 1 READY</p>
          </header>
          
          <Calendar todos={todos} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
          
          <MapSelector 
            maps={maps} 
            currentMapId={currentMapId} 
            setCurrentMapId={setCurrentMapId}
            onAddMap={handleAddMap}
          />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 flex flex-col z-10 relative">
          <main className="retro-panel flex-1 flex flex-col overflow-hidden relative">
            
            <div className="p-4 border-b-4 border-neon-green bg-black">
              <h2 className="font-retro text-xl text-neon-green uppercase">
                {maps.find(m => m.id === currentMapId)?.name || 'UNKNOWN ZONE'}
              </h2>
              {selectedDate && (
                <p className="font-retro text-[10px] text-neon-pink mt-2">
                  FILTERING: {selectedDate}
                </p>
              )}
            </div>

            <div className="p-4">
              <TodoInput onAdd={handleAddTodo} />
            </div>
            
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <div className="flex-1 bg-black overflow-y-auto px-4 pb-4">
                {mapTodos.length === 0 ? (
                  <div className="py-12 text-center text-neon-cyan font-mono text-xl uppercase animate-pulse">
                    NO QUESTS IN THIS ZONE...
                  </div>
                ) : filteredTodos.length === 0 ? (
                  <div className="py-12 text-center text-neon-pink font-mono text-xl uppercase">
                    NO MATCHING QUESTS FOUND.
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

            {mapTodos.length > 0 && (
              <FilterBar 
                activeCount={activeCount}
                filter={filter}
                setFilter={setFilter}
                onClearCompleted={handleClearCompleted}
                hasCompleted={mapTodos.some(t => t.completed)}
              />
            )}
          </main>
        </div>
        
      </div>
    </div>
  );
}
