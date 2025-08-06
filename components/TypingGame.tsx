import React, { useState, useEffect, useRef, useCallback } from 'react';
import StatsDisplay from './StatsDisplay';
import { Stats, FinalStats } from '../types';
import ReplayIcon from './icons/ReplayIcon';

interface TypingGameProps {
  sentences: string[];
  onGameFinish: (stats: FinalStats) => void;
}

const TypingGame: React.FC<TypingGameProps> = ({ sentences, onGameFinish }) => {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [stats, setStats] = useState<Stats>({ kpm: 0, accuracy: 100, time: 0 });
  
  const totalTypedInGame = useRef(0);
  const totalErrorsInGame = useRef(0);
  const totalTimeTaken = useRef(0);
  const kpmHistory = useRef<number[]>([]);
  
  const sentenceStartTime = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentSentence = sentences[currentSentenceIndex];

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  const resetForNextSentence = useCallback(() => {
    setUserInput('');
    sentenceStartTime.current = null;
    const overallAccuracy = totalTypedInGame.current > 0
        ? Math.max(0, ((totalTypedInGame.current - totalErrorsInGame.current) / totalTypedInGame.current) * 100)
        : 100;
    setStats({ kpm: 0, accuracy: Math.round(overallAccuracy), time: 0 });
    focusInput();
  }, [focusInput, totalTypedInGame, totalErrorsInGame]);

  const handleRestartSentence = () => {
    // Restarting counts as errors for all mistyped characters so far
    const errorsInCurrentAttempt = Array.from(userInput).filter((char, index) => char !== currentSentence[index]).length;
    totalErrorsInGame.current += errorsInCurrentAttempt;
    resetForNextSentence();
  };
  
  const finishGame = useCallback(() => {
    const overallAccuracy = totalTypedInGame.current > 0
      ? Math.max(0, ((totalTypedInGame.current - totalErrorsInGame.current) / totalTypedInGame.current) * 100)
      : 100;
    
    const averageKpm = kpmHistory.current.length > 0
      ? kpmHistory.current.reduce((a, b) => a + b, 0) / kpmHistory.current.length
      : 0;

    const score = Math.round(averageKpm * (overallAccuracy / 100) * (averageKpm / 100));

    let rank = 'D';
    if (score > 400) rank = 'S+';
    else if (score > 300) rank = 'S';
    else if (score > 220) rank = 'A';
    else if (score > 150) rank = 'B';
    else if (score > 100) rank = 'C';

    onGameFinish({
      averageKpm: Math.round(averageKpm),
      overallAccuracy: Math.round(overallAccuracy),
      totalTime: parseFloat(totalTimeTaken.current.toFixed(2)),
      score,
      rank,
    });
  }, [onGameFinish]);

  const handleNextSentence = useCallback(() => {
    if (currentSentenceIndex < sentences.length - 1) {
      setCurrentSentenceIndex(prev => prev + 1);
      resetForNextSentence();
    } else {
      finishGame();
    }
  }, [currentSentenceIndex, sentences.length, resetForNextSentence, finishGame]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!sentenceStartTime.current && value.length > 0) {
      sentenceStartTime.current = Date.now();
    }
    
    setUserInput(value);
  };

  useEffect(() => {
    if (userInput === currentSentence) {
      const endTime = Date.now();
      const timeTaken = (endTime - (sentenceStartTime.current ?? endTime)) / 1000;
      totalTimeTaken.current += timeTaken;

      let errorsThisSentence = 0;
      for(let i=0; i<currentSentence.length; i++) {
        if(userInput[i] !== currentSentence[i]) {
            errorsThisSentence++;
        }
      }
      totalErrorsInGame.current += errorsThisSentence;
      totalTypedInGame.current += currentSentence.length;

      const kpm = timeTaken > 0 ? (currentSentence.length / timeTaken) * 60 : 0;
      kpmHistory.current.push(kpm);

      const overallAccuracy = totalTypedInGame.current > 0
        ? Math.max(0, ((totalTypedInGame.current - totalErrorsInGame.current) / totalTypedInGame.current) * 100)
        : 100;
      
      setStats({
        kpm: Math.round(kpm),
        accuracy: Math.round(overallAccuracy),
        time: parseFloat(timeTaken.toFixed(2)),
      });

      const timer = setTimeout(handleNextSentence, 800);
      return () => clearTimeout(timer);
    }
  }, [userInput, currentSentence, handleNextSentence, sentenceStartTime]);


  const renderSentence = () => {
    return (
      <div className="text-3xl font-mono tracking-wider leading-relaxed" onClick={focusInput} role="textbox" tabIndex={0} aria-label="タイピングする文章">
        {currentSentence.split('').map((char, index) => {
          let colorClass = 'text-slate-500';
          const isCursor = index === userInput.length;
          
          if (index < userInput.length) {
            colorClass = userInput[index] === char ? 'text-green-400' : 'text-red-500';
          }
          
          return (
            <span key={index} className={`${colorClass} transition-colors duration-200 relative`}>
              {char}
              {isCursor && (
                <span className="absolute left-0 bottom-[-4px] w-full h-1 bg-cyan-400 animate-pulse rounded-full" aria-hidden="true"></span>
              )}
            </span>
          );
        })}
      </div>
    );
  };
  
  return (
    <div className="w-full flex flex-col items-center gap-8 p-6 bg-slate-800/50 rounded-xl shadow-2xl border border-slate-700">
      <StatsDisplay stats={stats} />
      <div className="w-full p-6 bg-slate-900 rounded-lg text-center select-none min-h-[120px] flex items-center justify-center">
        {renderSentence()}
      </div>
      <input
        ref={inputRef}
        type="text"
        value={userInput}
        onChange={handleInputChange}
        className="absolute w-px h-px opacity-0"
        autoFocus
        onBlur={focusInput}
        aria-label="タイピング入力欄"
      />
      <div className="flex items-center gap-4">
        <button
          onClick={handleRestartSentence}
          className="flex items-center gap-2 px-5 py-2 bg-slate-700 text-slate-300 font-semibold rounded-lg hover:bg-slate-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-800"
          aria-label="現在の問題をやり直す"
        >
          <ReplayIcon className="w-5 h-5" />
          やり直す
        </button>
      </div>
       <div className="w-full text-center text-sm text-slate-400 mt-2">
          問題 {currentSentenceIndex + 1} / {sentences.length}
      </div>
    </div>
  );
};

export default TypingGame;
