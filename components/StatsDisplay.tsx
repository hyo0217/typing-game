
import React from 'react';
import { Stats } from '../types';

interface StatsDisplayProps {
  stats: Stats;
}

const StatItem: React.FC<{ label: string; value: string | number; unit: string; color: string }> = ({ label, value, unit, color }) => {
  return (
    <div className="flex flex-col items-center justify-center bg-slate-900 p-4 rounded-lg min-w-[120px] border-b-4 border-slate-700">
      <span className="text-sm text-slate-400">{label}</span>
      <div className="flex items-baseline">
        <span className={`text-4xl font-bold font-orbitron ${color}`}>{value}</span>
        <span className="text-sm text-slate-400 ml-1">{unit}</span>
      </div>
    </div>
  );
};

const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats }) => {
  return (
    <div className="w-full flex justify-center gap-4 sm:gap-8">
      <StatItem label="速度" value={stats.kpm} unit="文字/分" color="text-cyan-400" />
      <StatItem label="正確さ" value={stats.accuracy} unit="%" color="text-green-400" />
      <StatItem label="時間" value={stats.time} unit="秒" color="text-amber-400" />
    </div>
  );
};

export default StatsDisplay;
