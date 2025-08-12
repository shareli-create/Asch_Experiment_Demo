
import React, { useState } from 'react';
import { Results } from '../types';
import { useI18n } from '../hooks/useI18n';

interface ResultsScreenProps {
  results: Results;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, onRestart }) => {
  const { t } = useI18n();
  const [isFinished, setIsFinished] = useState(false);
  const conformityRate = results.totalCritical > 0 ? (results.conformedCount / results.totalCritical) * 100 : 0;
  const correctAnswersFormatted = `${results.correctCount} / ${results.totalTrials}`;

  if (isFinished) {
    return (
      <div className="text-center bg-slate-800 p-6 md:p-8 rounded-lg shadow-2xl max-w-3xl mx-auto animate-fade-in">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-400 mb-4">{t('finishTitle')}</h1>
        <p className="text-slate-300 text-base sm:text-lg">{t('finishMessage')}</p>
      </div>
    );
  }

  return (
    <div className="text-center bg-slate-800 p-4 sm:p-6 md:p-8 rounded-lg shadow-2xl max-w-3xl mx-auto animate-fade-in">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-400 mb-4">{t('resultsTitle')}</h1>
      <p className="text-slate-300 text-base sm:text-lg mb-8">{t('resultsSubtitle')}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left rtl:text-right mb-8">
        <div className="bg-slate-700 p-4 sm:p-6 rounded-lg">
          <h3 className="font-bold text-lg sm:text-xl text-slate-200 mb-2">{t('resultsPerformanceTitle')}</h3>
          <p className="text-slate-300">{t('resultsTotalTrials')}: <span className="font-bold text-white">{results.totalTrials}</span></p>
          <p className="text-slate-300">{t('resultsCorrect')}: <span className="font-bold text-green-400">{correctAnswersFormatted}</span></p>
        </div>
        <div className="bg-slate-700 p-4 sm:p-6 rounded-lg">
          <h3 className="font-bold text-lg sm:text-xl text-slate-200 mb-2">{t('resultsConformityTitle')}</h3>
          <p className="text-slate-300">{t('resultsCriticalTrials')}: <span className="font-bold text-white">{results.totalCritical}</span></p>
          <p className="text-slate-300">{t('resultsConformed')}: <span className="font-bold text-yellow-400">{results.conformedCount}</span></p>
          <p className="text-slate-300">{t('resultsConformityRate')}: <span className="font-bold text-yellow-400">{conformityRate.toFixed(0)}%</span></p>
        </div>
      </div>

      <div className="text-left rtl:text-right bg-slate-900/50 p-4 sm:p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-cyan-400 mb-3">{t('aboutTitle')}</h2>
        <p className="text-slate-400 mb-4 text-sm sm:text-base md:text-justify">
          {t('aboutParagraph1')}
        </p>
        <p className="text-slate-400 text-sm sm:text-base md:text-justify">
          {t('aboutParagraph2')}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row-reverse justify-center items-center gap-4 mt-8">
        <button
          onClick={onRestart}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg w-full sm:w-auto transform hover:scale-105 transition-all duration-300 ease-in-out shadow-lg"
        >
          {t('restartButton')}
        </button>
        <button
          onClick={() => setIsFinished(true)}
          className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-full text-lg w-full sm:w-auto transform hover:scale-105 transition-all duration-300 ease-in-out shadow-lg"
        >
          {t('finishButton')}
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;
