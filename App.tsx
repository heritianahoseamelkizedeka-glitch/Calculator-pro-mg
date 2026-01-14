import React, { useState, useEffect } from 'react';
import { History, Settings, MoreHorizontal, Calculator as CalcIcon } from 'lucide-react';
import { AppState, Theme, Language, AngleUnit, HistoryItem } from './types';
import { loadState, saveState } from './services/storageService';
import { runUnitTests } from './services/mathService';
import { useCalculator } from './hooks/useCalculator';
import Display from './components/Display';
import Button from './components/Button';
import HistoryModal from './components/HistoryModal';
import SettingsModal from './components/SettingsModal';

function App() {
  // Global App State
  const [appState, setAppState] = useState<AppState>(loadState());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isScientific, setIsScientific] = useState(false);

  // Persistence
  useEffect(() => {
    saveState(appState);
    // Apply theme
    if (appState.theme === Theme.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [appState]);

  // Run tests on mount
  useEffect(() => {
    runUnitTests();
  }, []);

  // Helpers to update partial state
  const updateState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const addToHistory = (item: HistoryItem) => {
    updateState({ history: [...appState.history, item] });
  };

  // Calculator Logic Hook
  const { state: calcState, handlePress, clearLongPress, setState: setCalcState } = useCalculator({
    angleUnit: appState.angleUnit,
    onAddToHistory: addToHistory,
    memory: appState.memory,
    setMemory: (val) => updateState({ memory: val }),
  });

  // Action Handlers
  const handleHistoryAction = {
    clearAll: () => updateState({ history: [] }),
    delete: (id: string) => updateState({ history: appState.history.filter(h => h.id !== id) }),
    replay: (expr: string) => {
        setCalcState(prev => ({ ...prev, input: expr, result: '', error: null, isEvaluated: false }));
        setIsHistoryOpen(false);
    }
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden max-w-md mx-auto shadow-2xl">
      
      {/* Header / Top Bar */}
      <header className="flex justify-between items-center p-4 bg-transparent z-10">
        <div className="flex gap-2">
            <button 
                onClick={() => setIsHistoryOpen(true)}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors"
                aria-label="History"
            >
                <History size={24} />
            </button>
            <button 
                onClick={() => setIsScientific(!isScientific)}
                className={`p-2 rounded-xl transition-colors flex items-center gap-1 font-bold text-sm ${isScientific ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'}`}
            >
                <CalcIcon size={20} />
                {isScientific ? 'SCI' : 'STD'}
            </button>
        </div>
        
        <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors"
            aria-label="Settings"
        >
            <Settings size={24} />
        </button>
      </header>

      {/* Main Display */}
      <Display 
        input={calcState.input} 
        result={calcState.result} 
        error={calcState.error}
        language={appState.language}
        memoryActive={appState.memory !== 0}
      />

      {/* Keypad Area */}
      <div className="flex-none p-4 pb-8 bg-slate-100 dark:bg-slate-900 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] transition-colors duration-300 z-20">
        
        {/* Grid System */}
        <div className={`grid gap-3 transition-all duration-300 ${isScientific ? 'grid-cols-5' : 'grid-cols-4'}`}>
          
          {/* Scientific Buttons (Left Column if Active) */}
          {isScientific && (
             <>
                <Button label="sin" onClick={() => handlePress('sin')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="cos" onClick={() => handlePress('cos')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="tan" onClick={() => handlePress('tan')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="ln" onClick={() => handlePress('ln')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="log" onClick={() => handlePress('log')} className="text-sm bg-slate-200 dark:bg-slate-800" />
             </>
          )}

          {/* Standard Layout injected into grid flow. 
              We use a fragment to allow grid-flow to place them. 
              But React Grid layout is tricky with conditional columns.
              Better approach: Hardcode rows based on mode.
          */}
          
          {/* Row 1 */}
          {!isScientific && (
            <>
                <Button label="AC" onClick={() => handlePress('AC')} variant="secondary" className="text-red-500" />
                <Button label="DEL" onClick={() => handlePress('DEL')} onLongPress={clearLongPress} variant="secondary" />
                <Button label="%" onClick={() => handlePress('%')} variant="secondary" />
                <Button label="÷" onClick={() => handlePress('÷')} variant="primary" />
            </>
          )}
          {isScientific && (
              <>
                <Button label="AC" onClick={() => handlePress('AC')} variant="secondary" className="text-red-500" />
                <Button label="DEL" onClick={() => handlePress('DEL')} variant="secondary" />
                <Button label="(" onClick={() => handlePress('(')} variant="secondary" />
                <Button label=")" onClick={() => handlePress(')')} variant="secondary" />
              </>
          )}

           {/* Row 2 (Scientific extra row if needed, or merged) */}
           {isScientific && (
               <>
                <Button label="√" onClick={() => handlePress('√')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="x²" onClick={() => handlePress('x²')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="xʸ" onClick={() => handlePress('xʸ')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="π" onClick={() => handlePress('π')} className="text-sm bg-slate-200 dark:bg-slate-800" />
                <Button label="÷" onClick={() => handlePress('÷')} variant="primary" />
               </>
           )}


           {/* Number Pad Rows */}
           {/* Row 7-8-9 */}
           <Button label="7" onClick={() => handlePress('7')} />
           <Button label="8" onClick={() => handlePress('8')} />
           <Button label="9" onClick={() => handlePress('9')} />
           <Button label="×" onClick={() => handlePress('×')} variant="primary" />

           {/* Row 4-5-6 */}
           <Button label="4" onClick={() => handlePress('4')} />
           <Button label="5" onClick={() => handlePress('5')} />
           <Button label="6" onClick={() => handlePress('6')} />
           <Button label="-" onClick={() => handlePress('-')} variant="primary" />

           {/* Row 1-2-3 */}
           <Button label="1" onClick={() => handlePress('1')} />
           <Button label="2" onClick={() => handlePress('2')} />
           <Button label="3" onClick={() => handlePress('3')} />
           <Button label="+" onClick={() => handlePress('+')} variant="primary" />

           {/* Row 0 */}
           <Button label="0" onClick={() => handlePress('0')} />
           <Button label="00" onClick={() => handlePress('00')} />
           <Button label="." onClick={() => handlePress('.')} />
           <Button label="=" onClick={() => handlePress('=')} variant="accent" />

           {/* Memory Row (Bottom) */}
           <div className={`col-span-full grid ${isScientific ? 'grid-cols-5' : 'grid-cols-4'} gap-3 mt-1`}>
             <Button label="MC" onClick={() => handlePress('MC')} className="h-12 text-sm text-slate-400 bg-transparent dark:bg-transparent shadow-none" />
             <Button label="MR" onClick={() => handlePress('MR')} className="h-12 text-sm text-slate-400 bg-transparent dark:bg-transparent shadow-none" />
             <Button label="M-" onClick={() => handlePress('M-')} className="h-12 text-sm text-slate-400 bg-transparent dark:bg-transparent shadow-none" />
             <Button label="M+" onClick={() => handlePress('M+')} className="h-12 text-sm text-slate-400 bg-transparent dark:bg-transparent shadow-none" />
             {isScientific && <div />} 
           </div>

        </div>
      </div>

      {/* Modals */}
      <HistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        history={appState.history}
        language={appState.language}
        onClearAll={handleHistoryAction.clearAll}
        onDelete={handleHistoryAction.delete}
        onReplay={handleHistoryAction.replay}
      />
      
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        language={appState.language}
        setLanguage={(l) => updateState({ language: l })}
        theme={appState.theme}
        setTheme={(t) => updateState({ theme: t })}
        angleUnit={appState.angleUnit}
        setAngleUnit={(a) => updateState({ angleUnit: a })}
      />

    </div>
  );
}

export default App;