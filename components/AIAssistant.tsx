
import React, { useState } from 'react';
import { getAIAssistance, speakText } from '../services/geminiService';
import { AccessibilitySettings, ThemeMode } from '../types';

interface Props {
  settings: AccessibilitySettings;
  currentStep: string;
  langName: string;
  uiStrings: any;
  onScrollToStart?: () => void;
}

const AIAssistant: React.FC<Props> = ({ settings, currentStep, langName, uiStrings, onScrollToStart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    const aiResponse = await getAIAssistance(
      query, 
      `The user is currently at the ${currentStep} stage of the voting process.`,
      langName
    );
    setResponse(aiResponse);
    setLoading(false);
    
    if (settings.audioGuide) {
      speakText(aiResponse, settings.language);
    }
  };

  const bgColor = settings.theme === ThemeMode.DARK ? 'bg-gray-800' : settings.theme === ThemeMode.HIGH_CONTRAST ? 'bg-black border-2 border-yellow-400' : 'bg-blue-600';
  const textColor = settings.theme === ThemeMode.HIGH_CONTRAST ? 'text-yellow-400' : 'text-white';

  const VoteIndiaLogo = ({ size = 32 }) => {
    const isHighContrast = settings.theme === ThemeMode.HIGH_CONTRAST;
    const saffron = isHighContrast ? '#FFFF00' : '#FF9933';
    const green = isHighContrast ? '#FFFF00' : '#138808';
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" stroke={saffron} strokeWidth="5" />
        <path d="M30 50L45 65L75 35" stroke={green} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      {!isOpen && currentStep === 'welcome' && (
        <div className="absolute bottom-full right-0 mb-6 flex flex-col items-center gap-2 animate-fadeIn">
          <button 
            onClick={onScrollToStart}
            className="group relative p-4 rounded-full bg-white/70 backdrop-blur-md border-2 border-white shadow-xl animate-bouncingArrow transition-all hover:scale-110 active:scale-95"
            aria-label={uiStrings.scrollHint}
          >
             <svg className="w-8 h-8 text-blue-600 group-hover:text-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
             </svg>
          </button>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-900 bg-white/60 px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
            {uiStrings.scrollHint}
          </span>
        </div>
      )}

      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className={`${bgColor} ${textColor} p-3 rounded-2xl shadow-lg hover:scale-105 transition-transform flex flex-col items-center gap-1 font-black min-w-[80px]`}
          aria-label="Open Voting Assistant"
          style={{ padding: settings.largeTargets ? '1.5rem 1rem' : '0.75rem 0.5rem' }}
        >
          <VoteIndiaLogo size={settings.largeTargets ? 32 : 24} />
          <span className="uppercase tracking-widest text-[8px]" style={{ fontSize: `${settings.fontSize * 0.6}rem` }}>
            {uiStrings.helpDesk || "Help Desk"}
          </span>
        </button>
      ) : (
        <div 
          className={`w-72 md:w-80 rounded-2xl shadow-2xl border flex flex-col overflow-hidden transition-all duration-300
            ${settings.theme === ThemeMode.DARK ? 'bg-gray-900 border-gray-700' : 
              settings.theme === ThemeMode.HIGH_CONTRAST ? 'bg-black border-yellow-400' : 
              'bg-white border-gray-200'}`}
        >
          <div className={`${bgColor} ${textColor} p-3 flex justify-between items-center`}>
            <h3 className="font-bold flex items-center gap-2 text-xs" style={{ fontSize: `${settings.fontSize * 1}rem` }}>
              <VoteIndiaLogo size={18} />
              {uiStrings.helpDesk || "Help Desk"}
            </h3>
            <button onClick={() => setIsOpen(false)} aria-label="Close Assistant">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-y-auto min-h-[150px] max-h-[350px]">
            {response ? (
              <div 
                className={`mb-4 p-3 rounded-lg text-sm ${settings.theme === ThemeMode.HIGH_CONTRAST ? 'text-yellow-400' : settings.theme === ThemeMode.DARK ? 'text-gray-300' : 'text-gray-700'}`}
                style={{ fontSize: `${settings.fontSize * 0.9}rem` }}
              >
                {response}
              </div>
            ) : (
              <div className="text-gray-400 text-center py-6 text-xs">Ask me anything about how to vote! I'm your official guide.</div>
            )}
            {loading && <div className="animate-pulse text-blue-500 font-bold text-xs">Thinking...</div>}
          </div>

          <form onSubmit={handleAsk} className="p-3 border-t border-gray-100 flex gap-2">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask..."
              className="flex-1 p-2 rounded-lg border bg-gray-50 text-xs outline-none focus:border-blue-500"
              style={{ fontSize: `${settings.fontSize * 0.9}rem` }}
            />
            <button 
              type="submit"
              className={`${bgColor} ${textColor} px-3 py-1 rounded-lg hover:opacity-90 active:scale-95 font-bold text-xs`}
            >
              Ask
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
