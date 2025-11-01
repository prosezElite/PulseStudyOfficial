
import React, { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Task, Note, ModalContent } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import NotesSection from './components/NotesSection';
import TasksSection from './components/TasksSection';
import AiSolver from './components/AiSolver';
import QuickTools from './components/QuickTools';
import Footer from './components/Footer';
import NoteModal from './components/modals/NoteModal';
import CalculatorModal from './components/modals/CalculatorModal';
import StatsModal from './components/modals/StatsModal';
import { ranks } from './constants';

const App: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('ps_tasks_v3', []);
  const [notes, setNotes] = useLocalStorage<Note[]>('ps_notes_v3', []);
  const [focusTime, setFocusTime] = useLocalStorage<number>('ps_focus_v3', 0);
  const [xp, setXp] = useLocalStorage<number>('ps_xp_v3', 0);
  const [level, setLevel] = useLocalStorage<number>('ps_level_v3', 1);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<ModalContent>({ type: null });
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const addXP = useCallback((amount: number) => {
    setXp(prevXp => {
      let newXp = prevXp + amount;
      let newLevel = level;
      let required = newLevel * 100;

      while (newXp >= required) {
        newXp -= required;
        newLevel++;
        required = newLevel * 100;
      }
      setLevel(newLevel);
      return newXp;
    });
  }, [level, setLevel, setXp]);

  const currentRank = ranks.find(r => xp >= r.min && xp <= r.max) ?? ranks[ranks.length - 1];

  const handleOpenModal = (type: ModalContent['type'], data?: any) => {
    if (type === 'note' && data) {
      setEditingNote(data);
    } else {
      setEditingNote(null);
    }
    setModalContent({ type, data });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingNote(null);
    // Give time for modal to fade out before resetting content
    setTimeout(() => setModalContent({ type: null }), 300);
  };

  const handleSaveNote = (noteToSave: Note) => {
    const existingIndex = notes.findIndex(n => n.id === noteToSave.id);
    if (existingIndex > -1) {
      const updatedNotes = [...notes];
      updatedNotes[existingIndex] = noteToSave;
      setNotes(updatedNotes);
    } else {
      setNotes([noteToSave, ...notes]);
      addXP(15);
    }
    handleCloseModal();
  };
  
  const handleDeleteNote = (noteId: string) => {
      setNotes(notes.filter(n => n.id !== noteId));
      handleCloseModal();
  };

  const handleAddTask = (title: string) => {
      if (!title) return;
      const newTask: Task = { id: Date.now().toString(), title, done: false, created: Date.now() };
      setTasks([newTask, ...tasks]);
  };
  
  const handleToggleTask = (id: string) => {
      setTasks(tasks.map(t => {
          if (t.id === id) {
              if (!t.done) addXP(10);
              return { ...t, done: !t.done };
          }
          return t;
      }));
  };
  
  const handleDeleteTask = (id: string) => {
      setTasks(tasks.filter(t => t.id !== id));
  };


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <Dashboard
          taskCount={tasks.length}
          noteCount={notes.length}
          focusTime={focusTime}
          setFocusTime={setFocusTime}
          addXP={addXP}
          xp={xp}
          level={level}
          rank={currentRank}
        />
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <NotesSection notes={notes} onEditNote={(note) => handleOpenModal('note', note)} onNewNote={() => handleOpenModal('note')} />
          </div>
          <aside className="space-y-6">
            <TasksSection tasks={tasks} onAddTask={handleAddTask} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />
          </aside>
        </section>
        <AiSolver />
        <QuickTools onOpenModal={handleOpenModal} />
      </main>
      <Footer />
      
      {modalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={handleCloseModal}
        >
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            {modalContent.type === 'note' && <NoteModal note={editingNote} onSave={handleSaveNote} onDelete={handleDeleteNote} onClose={handleCloseModal} />}
            {modalContent.type === 'calculator' && <CalculatorModal onClose={handleCloseModal} />}
            {modalContent.type === 'stats' && (
              <StatsModal
                stats={{
                  tasks: tasks.length,
                  notes: notes.length,
                  focusTime,
                  xp,
                  level,
                  rank: currentRank.name
                }}
                onClose={handleCloseModal}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
