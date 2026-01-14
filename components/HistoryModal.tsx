import React from 'react';
import { HistoryItem, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { X, Copy, RotateCcw, Trash2, Trash } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  language: Language;
  onClearAll: () => void;
  onDelete: (id: string) => void;
  onReplay: (expr: string) => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ 
  isOpen, onClose, history, language, onClearAll, onDelete, onReplay 
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast here
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 dark:bg-slate-900 flex flex-col animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between p-4 border-b dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <h2 className="text-xl font-bold dark:text-white">{t.history}</h2>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 dark:text-white">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <RotateCcw size={48} className="mb-4 opacity-50" />
            <p>{t.emptyHistory}</p>
          </div>
        ) : (
          history.slice().reverse().map((item) => (
            <div key={item.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm text-slate-400">
                  {new Date(item.timestamp).toLocaleString(language === Language.FR ? 'fr-FR' : 'mg-MG')}
                </span>
                <div className="flex gap-2">
                    <button onClick={() => onDelete(item.id)} className="text-red-400 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
              </div>
              <div className="text-right font-mono text-slate-500 dark:text-slate-400 text-lg mb-1">{item.expression}</div>
              <div className="text-right font-bold text-2xl dark:text-white text-slate-800">= {item.result}</div>
              
              <div className="flex justify-end gap-3 mt-3 pt-3 border-t dark:border-slate-700">
                 <button onClick={() => onReplay(item.expression)} className="flex items-center gap-1 text-sm font-medium text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-700 px-3 py-1 rounded-lg">
                    <RotateCcw size={14} /> {t.replay}
                 </button>
                 <button onClick={() => handleCopy(item.result)} className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1 rounded-lg dark:text-slate-300">
                    <Copy size={14} /> {t.copy}
                 </button>
              </div>
            </div>
          ))
        )}
      </div>

      {history.length > 0 && (
        <div className="p-4 border-t dark:border-slate-800 bg-white dark:bg-slate-900">
          <button 
            onClick={onClearAll}
            className="w-full py-3 flex items-center justify-center gap-2 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 rounded-xl font-semibold active:scale-95 transition-transform"
          >
            <Trash size={20} />
            {t.clearAll}
          </button>
        </div>
      )}
    </div>
  );
};

export default HistoryModal;