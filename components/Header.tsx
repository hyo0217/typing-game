
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center p-4 mb-8">
      <h1 className="text-5xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
        TYPING GAME
      </h1>
      <p className="text-slate-400">日本語タイピングゲーム</p>
    </header>
  );
};

export default Header;
