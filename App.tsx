import React, { useState, useCallback } from 'react';
import { fetchTypingSentences } from './services/geminiService';
import TypingGame from './components/TypingGame';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import GameResult from './components/GameResult';
import { GameState, FinalStats } from './types';

const SENTENCE_OPTIONS = [5, 10, 15];

function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.Idle);
  const [sentences, setSentences] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [numberOfSentences, setNumberOfSentences] = useState(10);
  const [finalStats, setFinalStats] = useState<FinalStats | null>(null);

  const startGame = useCallback(async () => {
    setGameState(GameState.Loading);
    setError(null);
    setFinalStats(null);
    try {
      const fetchedSentences = await fetchTypingSentences(numberOfSentences);
      if (fetchedSentences.length === numberOfSentences) {
        setSentences(fetchedSentences);
        setGameState(GameState.Playing);
      } else {
        setError('お題の文章を必要数生成できませんでした。もう一度お試しください。');
        setGameState(GameState.Error);
      }
    } catch (e) {
      console.error(e);
      setError('APIの呼び出し中にエラーが発生しました。APIキーが設定されているか確認してください。');
      setGameState(GameState.Error);
    }
  }, [numberOfSentences]);

  const handleGameFinish = useCallback((stats: FinalStats) => {
    setFinalStats(stats);
    setGameState(GameState.Finished);
  }, []);

  const backToTitle = useCallback(() => {
    setGameState(GameState.Idle);
  }, []);


  const renderContent = () => {
    switch (gameState) {
      case GameState.Loading:
        return (
          <div className="text-center">
            <LoadingSpinner />
            <p className="mt-4 text-lg text-slate-400">AIがお題を生成中 ({numberOfSentences}問)...</p>
          </div>
        );
      case GameState.Playing:
        return <TypingGame sentences={sentences} onGameFinish={handleGameFinish} />;
      case GameState.Finished:
        return finalStats && <GameResult stats={finalStats} onRestart={startGame} onBackToTitle={backToTitle} />;
       case GameState.Error:
         return (
          <div className="text-center flex flex-col items-center gap-6 p-4 bg-red-900/50 border border-red-500 rounded-lg">
            <h2 className="text-2xl font-bold text-red-400">エラーが発生しました</h2>
            <p className="text-slate-200">{error}</p>
            <button
              onClick={startGame}
              className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              再試行
            </button>
          </div>
        );
      case GameState.Idle:
      default:
        return (
          <div className="text-center flex flex-col items-center gap-6">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">日本語タイピングゲームへようこそ</h2>
            <p className="max-w-xl text-lg text-slate-300">
              問題数を選択して、AIが生成したお題でタイピングスキルを磨きましょう。
            </p>
            <div className="my-4 flex items-center gap-2 sm:gap-4 p-2 bg-slate-800 rounded-lg">
                <span className="text-slate-400 font-bold px-2">問題数:</span>
                {SENTENCE_OPTIONS.map(num => (
                    <button
                        key={num}
                        onClick={() => setNumberOfSentences(num)}
                        className={`px-4 sm:px-6 py-2 rounded-md font-bold transition-all duration-300 ${
                            numberOfSentences === num 
                            ? 'bg-cyan-500 text-white shadow-lg' 
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                    >
                        {num}問
                    </button>
                ))}
            </div>
            <button
              onClick={startGame}
              className="px-10 py-4 bg-cyan-500 text-white font-bold text-xl rounded-lg hover:bg-cyan-400 transition-transform duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              スタート
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <Header />
      <main className="w-full max-w-4xl mx-auto flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      <footer className="w-full text-center p-4 mt-8">
          <p className="text-slate-500 text-sm">
              Powered by Google Gemini API
          </p>
      </footer>
    </div>
  );
}

export default App;
