import { useState, useCallback } from 'react';
import { AngleUnit, CalculatorState, HistoryItem } from '../types';
import { evaluateExpression } from '../services/mathService';
import { v4 as uuidv4 } from 'uuid';

interface UseCalculatorProps {
  angleUnit: AngleUnit;
  onAddToHistory: (item: HistoryItem) => void;
  memory: number;
  setMemory: (val: number) => void;
}

export const useCalculator = ({ angleUnit, onAddToHistory, memory, setMemory }: UseCalculatorProps) => {
  const [state, setState] = useState<CalculatorState>({
    input: '',
    result: '',
    error: null,
    isEvaluated: false,
  });

  const handlePress = useCallback((key: string) => {
    setState((prev) => {
      // Reset after evaluation if typing a number, otherwise append operator
      if (prev.isEvaluated) {
        if (['+', '-', '×', '÷', '%', '^'].includes(key)) {
            return { ...prev, input: prev.result + key, result: '', isEvaluated: false, error: null };
        }
        // If typing a number or ( or func, start fresh
        if (!['M+', 'M-', 'MR', 'MC'].includes(key)) {
             return { ...prev, input: key, result: '', isEvaluated: false, error: null };
        }
      }

      // Memory Functions
      if (key === 'MC') {
        setMemory(0);
        return prev;
      }
      if (key === 'MR') {
         return { ...prev, input: prev.input + memory.toString() };
      }
      if (key === 'M+') {
         const val = prev.result ? parseFloat(prev.result) : parseFloat(evaluateExpression(prev.input, angleUnit));
         if (!isNaN(val)) setMemory(memory + val);
         return prev;
      }
      if (key === 'M-') {
        const val = prev.result ? parseFloat(prev.result) : parseFloat(evaluateExpression(prev.input, angleUnit));
        if (!isNaN(val)) setMemory(memory - val);
        return prev;
      }

      // Input Logic
      if (key === 'AC') {
        return { input: '', result: '', error: null, isEvaluated: false };
      }
      
      if (key === 'DEL') {
        if (prev.error) return { ...prev, error: null, input: '' };
        return { ...prev, input: prev.input.slice(0, -1) };
      }

      if (key === '+/-') {
         // Simple toggle for the current number being typed would be complex in string
         // Simpler approach: wrap everything in -(...) or remove it
         if (prev.input.startsWith('-(') && prev.input.endsWith(')')) {
             return { ...prev, input: prev.input.slice(2, -1) };
         }
         return { ...prev, input: `-(${prev.input})` };
      }

      if (key === '=') {
        if (!prev.input) return prev;
        const res = evaluateExpression(prev.input, angleUnit);
        
        if (res.startsWith('Error')) {
          return { ...prev, error: res === "Error: DivByZero" ? "divByZero" : "invalidExpression", result: '' };
        }

        // Add to history
        onAddToHistory({
            id: uuidv4(),
            expression: prev.input,
            result: res,
            timestamp: Date.now()
        });

        return { ...prev, result: res, isEvaluated: true };
      }

      // Prevent multiple operators in a row (basic)
      const lastChar = prev.input.slice(-1);
      const isOperator = (c: string) => ['+', '-', '×', '÷'].includes(c);
      if (isOperator(lastChar) && isOperator(key)) {
          return { ...prev, input: prev.input.slice(0, -1) + key };
      }

      // Scientific functions often come with opening parenthesis
      if (['sin', 'cos', 'tan', 'log', 'ln', '√'].includes(key)) {
          return { ...prev, input: prev.input + key + '(' };
      }
      if (key === 'x²') return { ...prev, input: prev.input + '^2' };
      if (key === 'xʸ') return { ...prev, input: prev.input + '^' };

      return { ...prev, input: prev.input + key, error: null };
    });
  }, [angleUnit, memory, onAddToHistory, setMemory]);

  const clearLongPress = useCallback(() => {
     setState({ input: '', result: '', error: null, isEvaluated: false });
  }, []);

  return { state, handlePress, clearLongPress, setState };
};