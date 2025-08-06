import React from 'react';
import { FinalStats } from '../types';
import ReplayIcon from './icons/ReplayIcon';

interface GameResultProps {
  stats: FinalStats;
  onRestart: () => void;
  onBackToTitle: () => void;
}

const ResultItem: React.FC<{ label: string; value: string | number; unit?: string; className?: string }> = ({ label, value, unit, className }) => (
    <div className="flex flex-col items-center p-3 sm:p-4 rounded-lg bg-slate-800/50">
        <span className="text-sm sm:text-base text-slate-400">{label}</span>
        <p className={`text-3xl sm:text-4xl font-bold font-orbitron ${className}`}>
            {value}
            {unit && <span className="text-base sm:text-xl font-sans text-slate-300 ml-1">{unit}</span>}
        </p>
    </div>
);


const GameResult: React.FC<GameResultProps> = ({ stats, onRestart, onBackToTitle }) => {
  const getRankColor = (rank: string) => {
    switch(rank) {
      case 'S+': return 'text-red-500';
      case 'S': return 'text-yellow-400';
      case 'A': return 'text-cyan-400';
      case 'B': return 'text-green-400';
      case 'C': return 'text-blue-400';
      default: return 'text-slate-400';
    }
  }

  return (
    <div className="text-center flex flex-col items-center gap-6 p-6 sm:p-8 bg-slate-800/50 rounded-xl shadow-2xl border border-slate-700 w-full max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">ゲーム結果</h2>
        
        <div className="my-4 grid grid-cols-2 gap-4 w-full">
            <div className="flex flex-col items-center justify-center">
                <p className="text-xl sm:text-2xl text-slate-300">ランク</p>
                <p className={`text-8xl sm:text-9xl font-bold font-orbitron animate-pulse ${getRankColor(stats.rank)}`}>{stats.rank}</p>
            </div>
             <div className="flex flex-col items-center justify-center">
                <p className="text-xl sm:text-2xl text-slate-300">スコア</p>
                <p className="text-6xl sm:text-7xl font-bold font-orbitron text-white">{stats.score}</p>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full text-center">
            <ResultItem label="平均速度" value={stats.averageKpm} unit="文字/分" className="text-cyan-400" />
            <ResultItem label="正確さ" value={stats.overallAccuracy} unit="%" className="text-green-400" />
            <ResultItem label="合計時間" value={stats.totalTime} unit="秒" className="text-amber-400" />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            <button
                onClick={onRestart}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
                <ReplayIcon className="w-6 h-6"/>
                もう一度プレイ
            </button>
             <button
                onClick={onBackToTitle}
                className="w-full sm:w-auto px-8 py-3 bg-slate-600 text-white font-bold rounded-lg hover:bg-slate-500 transition-colors duration-300"
            >
                タイトルへ
            </button>
        </div>
    </div>
  );
};

export default GameResult;
