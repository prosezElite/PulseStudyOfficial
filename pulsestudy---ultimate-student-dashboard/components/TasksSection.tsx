
import React, { useState } from 'react';
import type { Task } from '../types';

interface TasksSectionProps {
  tasks: Task[];
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TasksSection: React.FC<TasksSectionProps> = ({ tasks, onAddTask, onToggleTask, onDeleteTask }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = () => {
    onAddTask(newTaskTitle.trim());
    setNewTaskTitle('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/10">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-lg text-white">Tasks</h3>
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="New task..."
            className="p-2 rounded-md bg-transparent border border-white/20 text-sm focus:ring-2 focus:ring-violet-500 focus:outline-none w-40"
          />
          <button onClick={handleAddTask} className="px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors text-sm">Add</button>
        </div>
      </div>
      <ul className="mt-4 space-y-2 max-h-64 overflow-auto pr-2">
        {tasks.length > 0 ? tasks.map((task) => (
          <li key={task.id} className="p-3 rounded-lg bg-white/5 flex items-center justify-between transition-colors hover:bg-white/10">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggleTask(task.id)}
                className="h-4 w-4 rounded bg-white/10 border-white/20 text-violet-500 focus:ring-violet-500 cursor-pointer"
              />
              <span className={`font-medium ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>{task.title}</span>
            </div>
            <button onClick={() => onDeleteTask(task.id)} className="text-xs text-slate-500 hover:text-red-500 transition-colors">
              Delete
            </button>
          </li>
        )) : <p className="text-sm text-slate-500 text-center py-4">No tasks yet. Add one!</p>}
      </ul>
    </div>
  );
};

export default TasksSection;
