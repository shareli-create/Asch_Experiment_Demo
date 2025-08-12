
import React from 'react';
import { useI18n } from '../hooks/useI18n';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const { t, setLanguage, language } = useI18n();

  return (
    <div className="text-center bg-slate-800 p-6 md:p-8 rounded-lg shadow-2xl max-w-2xl mx-auto animate-fade-in">
       <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setLanguage('en')}
          className={`px-4 py-1 text-sm rounded-full transition-colors ${language === 'en' ? 'bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          English
        </button>
        <button
          onClick={() => setLanguage('he')}
          className={`px-4 py-1 text-sm rounded-full transition-colors ${language === 'he' ? 'bg-cyan-500 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          עברית
        </button>
      </div>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-400 mb-4">{t('startTitle')}</h1>
      <p className="text-slate-300 text-base sm:text-lg mb-6">
        {t('startSubtitle')}
      </p>
      <p className="text-slate-400 mb-8 text-sm sm:text-base text-left rtl:text-right md:text-justify">
        {t('startInstructions')}
      </p>
      <button
        onClick={onStart}
        className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg transform hover:scale-105 transition-all duration-300 ease-in-out shadow-lg"
      >
        {t('startButton')}
      </button>
    </div>
  );
};

export default StartScreen;
