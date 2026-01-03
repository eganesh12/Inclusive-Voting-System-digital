
import React from 'react';
import { AccessibilitySettings, ThemeMode } from '../types';
import { SUPPORTED_LANGUAGES } from '../constants';

interface Props {
  settings: AccessibilitySettings;
  onChange: (settings: AccessibilitySettings) => void;
  uiStrings: any;
  onRefresh?: () => void;
}

const AccessibilityPanel: React.FC<Props> = ({ settings, onChange, uiStrings, onRefresh }) => {
  const updateSetting = <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  const isHighContrast = settings.theme === ThemeMode.HIGH_CONTRAST;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-50 py-2 px-4 border-t shadow-2xl transition-colors duration-300 backdrop-blur-md
        ${settings.theme === ThemeMode.DARK ? 'bg-gray-900/95 border-gray-700 text-white' : 
          settings.theme === ThemeMode.HIGH_CONTRAST ? 'bg-black border-yellow-400 text-yellow-400' : 
          'bg-white/95 border-gray-200 text-gray-800'}`}
      role="region"
      aria-label="Accessibility Settings"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex items-center gap-3">
          <h2 className="font-black whitespace-nowrap text-[10px] uppercase tracking-wider opacity-60">
            {uiStrings.controls}
          </h2>
          
          <div className="flex gap-1 items-center" role="group">
             <button 
              onClick={() => updateSetting('fontSize', Math.max(1, settings.fontSize - 0.25))}
              className={`w-7 h-7 flex items-center justify-center rounded font-bold transition-transform active:scale-90
                ${isHighContrast ? 'bg-yellow-400 text-black' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              title={uiStrings.decrease}
            >
              -
            </button>
            <span className="font-mono text-[10px] w-8 text-center font-black">{Math.round(settings.fontSize * 100)}%</span>
            <button 
              onClick={() => updateSetting('fontSize', Math.min(4, settings.fontSize + 0.25))}
              className={`w-7 h-7 flex items-center justify-center rounded font-bold transition-transform active:scale-90
                ${isHighContrast ? 'bg-yellow-400 text-black' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              title={uiStrings.increase}
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px]">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-blue-50/10 p-1 rounded-lg border border-transparent hover:border-blue-500/30 transition-all">
            <label htmlFor="lang-select" className="font-black opacity-60 uppercase tracking-tighter ml-1">{uiStrings.lang}</label>
            <div className="flex items-center gap-1">
              <select 
                id="lang-select"
                value={settings.language}
                onChange={(e) => updateSetting('language', e.target.value)}
                className={`py-1 px-2 rounded font-black border-none outline-none appearance-none cursor-pointer
                  ${settings.theme === ThemeMode.DARK ? 'bg-gray-800' : 
                    isHighContrast ? 'bg-black text-yellow-400' : 
                    'bg-white text-blue-800'}`}
              >
                {SUPPORTED_LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
              {onRefresh && (
                <button 
                  onClick={onRefresh}
                  className="p-1 hover:bg-blue-100 rounded-full transition-colors group"
                  title={uiStrings.refreshHint}
                >
                  <svg className={`w-3.5 h-3.5 group-active:rotate-180 transition-transform duration-500 ${isHighContrast ? 'text-yellow-400' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 border-l pl-4 border-gray-400/30">
            <label htmlFor="theme-select" className="font-black opacity-60 uppercase tracking-tighter">{uiStrings.theme}</label>
            <select 
              id="theme-select"
              value={settings.theme}
              onChange={(e) => updateSetting('theme', e.target.value as ThemeMode)}
              className={`py-1 px-1 rounded font-bold border outline-none
                ${settings.theme === ThemeMode.DARK ? 'bg-gray-800 border-gray-600' : 
                  isHighContrast ? 'bg-black border-yellow-400 text-yellow-400' : 
                  'bg-white border-gray-300 text-gray-700'}`}
            >
              <option value={ThemeMode.LIGHT}>Light</option>
              <option value={ThemeMode.DARK}>Dark</option>
              <option value={ThemeMode.HIGH_CONTRAST}>Contrast</option>
            </select>
          </div>

          <label className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
            <input 
              type="checkbox" 
              checked={settings.audioGuide}
              onChange={(e) => updateSetting('audioGuide', e.target.checked)}
              className="w-3 h-3 rounded"
            />
            <span className="font-black">{uiStrings.audio}</span>
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
            <input 
              type="checkbox" 
              checked={settings.simplifiedLanguage}
              onChange={(e) => updateSetting('simplifiedLanguage', e.target.checked)}
              className="w-3 h-3 rounded"
            />
            <span className="font-black">{uiStrings.simple}</span>
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
            <input 
              type="checkbox" 
              checked={settings.largeTargets}
              onChange={(e) => updateSetting('largeTargets', e.target.checked)}
              className="w-3 h-3 rounded"
            />
            <span className="font-black">{uiStrings.large}</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default AccessibilityPanel;
