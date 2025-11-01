
import React from 'react';

interface StatsModalProps {
  stats: {
    tasks: number;
    notes: number;
    focusTime: number;
    xp: number;
    level: number;
    rank: string;
  };
  onClose: () => void;
}

const StatItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-white/10">
        <span className="text-slate-400">{label}:</span>
        <span className="font-semibold text-white">{value}</span>
    </div>
);

const StatsModal: React.FC<StatsModalProps> = ({ stats, onClose }) => {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-lg text-white">Your Stats</h4>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition">✕</button>
      </div>
      <div className="mt-4 space-y-1">
          <StatItem label="Total Tasks" value={stats.tasks} />
          <StatItem label="Total Notes" value={stats.notes} />
          <StatItem label="Total Focus Time" value={`${stats.focusTime} minutes`} />
          <StatItem label="Current Level" value={stats.level} />
          <StatItem label="Current XP" value={stats.xp} />
          <StatItem label="Current Rank" value={stats.rank} />
      </div>
    </div>
  );
};

export default StatsModal;
