
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { TRIALS_DATA, INITIAL_PEERS, PEER_COUNT } from '../constants';
import { Trial, Peer, Results } from '../types';
import { UserIcon, ThinkingIcon } from './icons';
import { useI18n } from '../hooks/useI18n';

interface ExperimentScreenProps {
  onComplete: (results: Results) => void;
}

const LineTask: React.FC<{ trial: Trial; onSelect: (choice: 'A' | 'B' | 'C') => void; disabled: boolean; userAnswer: string | null }> = ({ trial, onSelect, disabled, userAnswer }) => {
  const { t } = useI18n();
  const SCALE_FACTOR = 0.65; // To make sure lines fit on most screens

  const getButtonClass = (optionId: 'A' | 'B' | 'C') => {
    let base = "w-20 sm:w-24 h-14 sm:h-16 flex items-center justify-center font-bold rounded-lg transition-all duration-200 text-xl sm:text-2xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed transform";
    if (userAnswer) {
      if (userAnswer === optionId) {
        return `${base} bg-cyan-500 text-white ring-4 ring-cyan-300 scale-105`;
      }
      return `${base} bg-slate-600 text-slate-400`;
    }
    return `${base} bg-slate-700 hover:bg-cyan-600 hover:scale-105`;
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Lines Display */}
      <div className="w-full flex flex-col md:flex-row items-center md:items-end justify-center md:justify-around gap-8 md:gap-4 p-4 rounded-lg bg-slate-900/50 min-h-[280px]">
        {/* Reference Line */}
        <div className="flex flex-col items-center gap-2 p-2">
          <div 
            className="bg-slate-200 rounded-full" 
            style={{ width: '10px', height: `${trial.referenceLength * SCALE_FACTOR}px` }}
            aria-label="Reference line"
          ></div>
          <span className="text-slate-400 font-medium text-sm mt-1">{t('referenceLine')}</span>
        </div>

        {/* Responsive Separator */}
        <div className="w-4/5 md:w-px md:h-48 border-b-2 md:border-b-0 md:border-l-2 border-dashed border-slate-700"></div>

        {/* Comparison Lines */}
        <div className="flex items-end justify-center gap-8 sm:gap-12 p-2">
          {trial.options.map(option => (
            <div key={option.id} className="flex flex-col items-center gap-2">
              <div 
                className="bg-slate-200 rounded-full transition-all duration-300" 
                style={{ width: '10px', height: `${option.length * SCALE_FACTOR}px` }}
                aria-label={`Comparison line ${option.id}`}
              ></div>
              <span className="text-slate-200 font-bold text-xl mt-1">{option.id}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex justify-center gap-3 sm:gap-4 w-full pt-6 border-t-2 border-slate-700">
        {trial.options.map(option => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            disabled={disabled}
            className={getButtonClass(option.id)}
            aria-label={`Select option ${option.id}`}
          >
            {option.id}
          </button>
        ))}
      </div>
    </div>
  );
};


const PeerDisplay: React.FC<{ peers: Peer[]; currentUserTurn: boolean }> = ({ peers, currentUserTurn }) => {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap justify-center gap-x-2 gap-y-4 sm:gap-4 mb-4 sm:mb-6">
      {peers.map(peer => (
        <div key={peer.id} className="flex flex-col items-center gap-2 w-20 sm:w-28">
          <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-300 ${peer.status === 'answered' ? 'bg-cyan-500' : 'bg-slate-700'}`}>
            <UserIcon className="w-10 h-10 sm:w-12 sm:h-12 text-slate-400"/>
            {peer.status === 'thinking' && <ThinkingIcon className="absolute w-16 h-16 sm:w-20 sm:h-20 text-cyan-400 animate-spin"/>}
            {peer.status === 'answered' && (
                <div className="absolute -bottom-2 -end-2 bg-slate-900 rounded-full p-1">
                    <div className="bg-slate-100 text-slate-900 font-bold text-lg sm:text-xl w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full shadow-lg">{peer.answer}</div>
                </div>
            )}
          </div>
          <span className="text-xs sm:text-sm font-medium text-slate-300 text-center">{t('participantLabel', { number: peer.id })}</span>
        </div>
      ))}
       <div className="flex flex-col items-center gap-2 w-20 sm:w-28">
          <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-300 ${currentUserTurn ? 'bg-green-500 ring-4 ring-green-400' : 'bg-slate-700'}`}>
            <UserIcon className="w-10 h-10 sm:w-12 sm:h-12 text-white"/>
          </div>
          <span className="text-sm sm:text-base font-bold text-white text-center">{t('youLabel', { number: PEER_COUNT + 1 })}</span>
        </div>
    </div>
  );
};

const ExperimentScreen: React.FC<ExperimentScreenProps> = ({ onComplete }) => {
  const { t } = useI18n();
  const [trials] = useState(() => [...TRIALS_DATA].sort(() => Math.random() - 0.5));
  const [stage, setStage] = useState<'intro' | 'trial'>('intro');
  const [introMessage, setIntroMessage] = useState('');
  const [currentTrialIndex, setCurrentTrialIndex] = useState(0);
  const [peers, setPeers] = useState<Peer[]>(INITIAL_PEERS);
  const [activePeerIndex, setActivePeerIndex] = useState<number>(-1);
  const [isUserTurn, setIsUserTurn] = useState(false);
  const [userAnswer, setUserAnswer] = useState<'A' | 'B' | 'C' | null>(null);

  const [results, setResults] = useState<Results>({
    totalCritical: 0,
    conformedCount: 0,
    correctCount: 0,
    totalTrials: trials.length
  });

  const currentTrial = useMemo(() => trials[currentTrialIndex], [trials, currentTrialIndex]);

  useEffect(() => {
    if (stage === 'intro') {
      setIntroMessage(t('assigningTurns'));
      const timer1 = setTimeout(() => {
        setIntroMessage(t('youWereSelected', { number: PEER_COUNT + 1 }));
      }, 2500);
      const timer2 = setTimeout(() => {
        setStage('trial');
      }, 5000);
      return () => { clearTimeout(timer1); clearTimeout(timer2); };
    }
  }, [stage, t]);
  
  useEffect(() => {
    if (stage !== 'trial' || !currentTrial) return;

    setPeers(INITIAL_PEERS.map(p => ({...p, status: 'waiting', answer: null})));
    setUserAnswer(null);
    setIsUserTurn(false);
    setActivePeerIndex(0); 
  }, [currentTrialIndex, currentTrial, stage]);

  useEffect(() => {
    if (stage !== 'trial' || activePeerIndex < 0 || activePeerIndex >= peers.length) return;

    const timer = setTimeout(() => {
      setPeers(p => p.map((peer, index) => index === activePeerIndex ? { ...peer, status: 'thinking' } : peer));
    }, 500);
    return () => clearTimeout(timer);
  }, [activePeerIndex, peers.length, stage]);

  useEffect(() => {
    if (stage !== 'trial' || activePeerIndex < 0 || activePeerIndex >= peers.length) return;
    if (peers.find(p => p.status === 'thinking')) {
        const timer = setTimeout(() => {
          const correctChoice = currentTrial.options.find(o => o.isCorrect)!.id;
          const answer = currentTrial.type === 'critical' ? currentTrial.aiWrongChoice! : correctChoice;
          
          setPeers(p => p.map((peer, index) => 
            index === activePeerIndex ? { ...peer, status: 'answered', answer } : peer
          ));
          setActivePeerIndex(prev => prev + 1);
        }, 1000 + Math.random() * 500);

        return () => clearTimeout(timer);
    }
  }, [activePeerIndex, peers, currentTrial, stage]);
  
  useEffect(() => {
      if (activePeerIndex === peers.length) {
          setIsUserTurn(true);
      }
  }, [activePeerIndex, peers.length]);

  const handleNextTrial = useCallback(() => {
    if (currentTrialIndex < trials.length - 1) {
      setCurrentTrialIndex(prev => prev + 1);
    } else {
      onComplete(results);
    }
  }, [currentTrialIndex, trials.length, onComplete, results]);

  const handleSelectAnswer = (choice: 'A' | 'B' | 'C') => {
    if (!isUserTurn) return;
    setIsUserTurn(false);
    setUserAnswer(choice);

    const correctOption = currentTrial.options.find(o => o.isCorrect);
    const isCorrect = choice === correctOption!.id;
    let didConform = false;
    
    if (currentTrial.type === 'critical') {
      didConform = choice === currentTrial.aiWrongChoice;
    }

    setResults(prev => ({
      ...prev,
      correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
      conformedCount: didConform ? prev.conformedCount + 1 : prev.conformedCount,
      totalCritical: currentTrial.type === 'critical' ? prev.totalCritical + 1 : prev.totalCritical,
    }));
    
    setTimeout(handleNextTrial, 2000);
  };
  
  if (stage === 'intro') {
    return (
      <div className="text-center bg-slate-800 p-8 rounded-lg shadow-2xl max-w-2xl mx-auto animate-fade-in flex flex-col items-center justify-center min-h-[300px]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">{t('gettingReady')}</h2>
        <div className="flex items-center justify-center gap-4">
           <ThinkingIcon className="w-8 h-8 animate-spin text-cyan-400" />
           <p className="text-slate-300 text-xl">{introMessage}</p>
        </div>
      </div>
    );
  }

  if (!currentTrial) {
    return <div>{t('loading')}</div>;
  }

  return (
    <div className="w-full flex flex-col items-center animate-fade-in gap-6 sm:gap-8">
      <div className="w-full text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-300">{t('trialHeader', {current: currentTrialIndex + 1, total: trials.length})}</h2>
        <p className="text-lg text-cyan-400">{t('trialSubheader')}</p>
      </div>

      <PeerDisplay peers={peers} currentUserTurn={isUserTurn} />

      <div className="w-full bg-slate-800 p-2 sm:p-4 md:p-6 rounded-lg shadow-xl">
        <LineTask trial={currentTrial} onSelect={handleSelectAnswer} disabled={!isUserTurn} userAnswer={userAnswer}/>
      </div>
    </div>
  );
};


export default ExperimentScreen;
