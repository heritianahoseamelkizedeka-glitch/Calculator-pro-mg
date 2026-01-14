import React, { useRef, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface DisplayProps {
  input: string;
  result: string;
  error: string | null;
  language: Language;
  memoryActive: boolean;
}

const Display: React.FC<DisplayProps> = ({ input, result, error, language, memoryActive }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  // Auto scroll input
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [input]);

  const displayError = error ? (error === 'divByZero' ? t.divByZero : t.invalidExpression) : null;

  return (
    <div className="flex-1 flex flex-col justify-end items-end p-6 space-y-2 bg-slate-50 dark:bg-slate-950 w-full overflow-hidden transition-colors duration-300">
      
      {/* Status Bar */}
      <div className="w-full flex justify-between text-xs text-slate-400 font-mono mb-auto pt-2">
         <span>{memoryActive ? 'M' : ''}</span>
      </div>

      {/* Input Expression */}
      <div 
        ref={scrollRef}
        className={`w-full overflow-x-auto whitespace-nowrap text-right text-slate-500 dark:text-slate-400 font-mono transition-all duration-200 scrollbar-hide ${result ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl text-slate-900 dark:text-slate-100'}`}
      >
        {input || '0'}
      </div>

      {/* Result or Error */}
      <div className="text-right min-h-[3rem] sm:min-h-[4rem] text-slate-900 dark:text-white font-bold break-all">
        {displayError ? (
            <span className="text-red-500 text-xl sm:text-2xl">{displayError}</span>
        ) : (
            <span className={`text-5xl sm:text-6xl transition-all ${result ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {result ? `= ${result}` : ''}
            </span>
        )}
      </div>
    </div>
  );
};

export default Display;