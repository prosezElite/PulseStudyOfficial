import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Rank } from '../types';

interface DashboardProps {
  taskCount: number;
  noteCount: number;
  focusTime: number;
  setFocusTime: React.Dispatch<React.SetStateAction<number>>;
  addXP: (amount: number) => void;
  xp: number;
  level: number;
  rank: Rank;
}

const StatCard: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
    <div className="text-xs text-slate-400">{label}</div>
    <div className="text-lg font-bold">{value}</div>
  </div>
);

const formatDate = (d: Date) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

const PomodoroTimer: React.FC<{ onSessionComplete: (minutes: number) => void }> = ({ onSessionComplete }) => {
    const [duration, setDuration] = useState(25);
    const [secondsLeft, setSecondsLeft] = useState(duration * 60);
    const [isRunning, setIsRunning] = useState(false);
    // FIX: Replaced NodeJS.Timeout with number for browser compatibility.
    const intervalRef = useRef<number | null>(null);
  
    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setSecondsLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current!);
                        setIsRunning(false);
                        onSessionComplete(duration);
                        alert("Pomodoro session finished! Great work.");
                        return duration * 60;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isRunning, duration]);

    const handleReset = useCallback(() => {
        setIsRunning(false);
        setSecondsLeft(duration * 60);
    }, [duration]);

    const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newDuration = parseInt(e.target.value, 10) || 25;
        setDuration(newDuration);
        if (!isRunning) {
            setSecondsLeft(newDuration * 60);
        }
    };

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60).toString().padStart(2, '0');
        const secs = (s % 60).toString().padStart(2, '0');
        return `${m}:${secs}`;
    };

    return (
        <aside className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/10">
            <div className="text-sm text-slate-400 mb-2">Pomodoro</div>
             <div className="flex items-center gap-2 text-sm text-slate-400">
                <input 
                    id="customPomodoro" 
                    type="number" 
                    value={duration}
                    onChange={handleDurationChange}
                    className="w-16 text-slate-100 p-1 rounded-md bg-white/10 text-center focus:ring-2 focus:ring-violet-500 focus:outline-none"
                /> 
                <span>minutes</span>
            </div>
            <div className="text-5xl font-bold my-4 text-white">{formatTime(secondsLeft)}</div>
            <div className="flex gap-3">
                <button onClick={() => setIsRunning(!isRunning)} className="px-4 py-2 rounded-md bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-900 font-semibold w-24 transition-transform hover:scale-105">
                    {isRunning ? 'Pause' : 'Start'}
                </button>
                <button onClick={handleReset} className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors">Reset</button>
            </div>
            <div className="text-xs text-slate-500 mt-4 text-center">Use short breaks to recharge your mind.</div>
        </aside>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ taskCount, noteCount, focusTime, setFocusTime, addXP, xp, level, rank }) => {
    const handlePomodoroComplete = useCallback((minutes: number) => {
        setFocusTime(prev => prev + minutes);
        addXP(minutes);
    }, [addXP, setFocusTime]);

  const xpPercentage = Math.min((xp / (level * 100)) * 100, 100);

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-400">Hey, ready to slay today?</h1>
            <p className="text-sm text-slate-400 mt-1">Your hub for notes, tasks & focused sprints.</p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-xs text-slate-400">Today</div>
            <div className="font-semibold text-white">{formatDate(new Date())}</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Tasks" value={taskCount} />
          <StatCard label="Notes" value={noteCount} />
          <StatCard label="Focus Time" value={`${focusTime}m`} />
          <StatCard label="Level" value={level} />
        </div>

        <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4">
            <div 
                className="w-10 h-10 flex-shrink-0 flex items-center justify-center font-bold text-black rounded-full [clip-path:polygon(50%_0%,_100%_25%,_100%_75%,_50%_100%,_0%_75%,_0%_25%)]"
                style={{ backgroundColor: rank.badge }}
            >
                {rank.icon}
            </div>
            <div className="flex-1">
                <div className="text-xs text-slate-400 mb-1 flex justify-between">
                    <span>XP: {xp} / {level * 100}</span>
                    <span className="font-semibold text-white">Rank: {rank.name}</span>
                </div>
                <div className="w-full h-2.5 bg-black/30 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full transition-all duration-500 ease-out" 
                        style={{ width: `${xpPercentage}%` }}
                    ></div>
                </div>
            </div>
        </div>
      </div>

      <PomodoroTimer onSessionComplete={handlePomodoroComplete} />
    </section>
  );
};

export default Dashboard;