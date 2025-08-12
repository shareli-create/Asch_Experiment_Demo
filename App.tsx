
import React, { useState, useCallback } from 'react';
import { GameState, Results } from './types';
import StartScreen from './components/StartScreen';
import ExperimentScreen from './components/ExperimentScreen';
import ResultsScreen from './components/ResultsScreen';
import { I18nProvider } from './hooks/useI18n';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [results, setResults] = useState<Results | null>(null);

  const handleStart = useCallback(() => {
    setResults(null);
    setGameState('experiment');
  }, []);

  const handleComplete = useCallback((finalResults: Results) => {
    setResults(finalResults);
    setGameState('results');
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case 'start':
        return <StartScreen onStart={handleStart} />;
      case 'experiment':
        return <ExperimentScreen onComplete={handleComplete} />;
      case 'results':
        return results && <ResultsScreen results={results} onRestart={handleStart} />;
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <I18nProvider>
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-4 font-sans">
        <div className="w-full max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </I18nProvider>
  );
};

export default App;
