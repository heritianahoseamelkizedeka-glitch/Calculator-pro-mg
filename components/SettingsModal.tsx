import React from 'react';
import { AngleUnit, Language, Theme } from '../types';
import { TRANSLATIONS } from '../constants';
import { X, Moon, Sun, Info, Languages, Ruler } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  setLanguage: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  angleUnit: AngleUnit;
  setAngleUnit: (a: AngleUnit) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen, onClose, language, setLanguage, theme, setTheme, angleUnit, setAngleUnit
}) => {
  if (!isOpen) return null;
  const t = TRANSLATIONS[language];

  const SectionTitle = ({ icon: Icon, title }: { icon: any, title: string }) => (
    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium mb-3">
        <Icon size={18} />
        <span>{title}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-end sm:items-center p-0 sm:p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-300">
        
        <div className="flex items-center justify-between p-4 border-b dark:border-slate-800">
            <h2 className="text-xl font-bold dark:text-white">{t.settings}</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-white">
                <X size={24} />
            </button>
        </div>

        <div className="p-6 space-y-6">
            
            {/* Theme */}
            <div>
                <SectionTitle icon={theme === Theme.DARK ? Moon : Sun} title={t.theme} />
                <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                    <button 
                        onClick={() => setTheme(Theme.LIGHT)}
                        className={`py-2 rounded-lg text-sm font-semibold transition-all ${theme === Theme.LIGHT ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 dark:text-slate-400'}`}
                    >
                        {t.light}
                    </button>
                    <button 
                        onClick={() => setTheme(Theme.DARK)}
                        className={`py-2 rounded-lg text-sm font-semibold transition-all ${theme === Theme.DARK ? 'bg-slate-700 shadow-sm text-white' : 'text-slate-500'}`}
                    >
                        {t.dark}
                    </button>
                </div>
            </div>

            {/* Language */}
            <div>
                <SectionTitle icon={Languages} title={t.language} />
                <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                    <button 
                        onClick={() => setLanguage(Language.FR)}
                        className={`py-2 rounded-lg text-sm font-semibold transition-all ${language === Language.FR ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                    >
                        Français
                    </button>
                    <button 
                        onClick={() => setLanguage(Language.MG)}
                        className={`py-2 rounded-lg text-sm font-semibold transition-all ${language === Language.MG ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                    >
                        Malagasy
                    </button>
                </div>
            </div>

            {/* Angle Unit */}
            <div>
                <SectionTitle icon={Ruler} title={t.angleUnit} />
                <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                     <button 
                        onClick={() => setAngleUnit(AngleUnit.DEG)}
                        className={`py-2 rounded-lg text-sm font-semibold transition-all ${angleUnit === AngleUnit.DEG ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                    >
                        {t.degrees} (DEG)
                    </button>
                    <button 
                        onClick={() => setAngleUnit(AngleUnit.RAD)}
                        className={`py-2 rounded-lg text-sm font-semibold transition-all ${angleUnit === AngleUnit.RAD ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                    >
                        {t.radians} (RAD)
                    </button>
                </div>
            </div>

             {/* About */}
             <div className="pt-4 border-t dark:border-slate-800 text-center">
                <div className="flex items-center justify-center gap-2 text-slate-900 dark:text-white font-bold mb-1">
                    <Info size={16} />
                    <span>{t.about}</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.aboutText}</p>
                <p className="text-xs text-slate-400 mt-2">v1.0.0 • React • Tailwind • Offline</p>
             </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsModal;