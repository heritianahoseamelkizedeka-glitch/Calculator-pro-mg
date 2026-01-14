import React from 'react';

interface ButtonProps {
  label: string | React.ReactNode;
  onClick: () => void;
  onLongPress?: () => void;
  variant?: 'default' | 'primary' | 'secondary' | 'accent';
  className?: string;
  doubleWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  onLongPress,
  variant = 'default', 
  className = '',
  doubleWidth = false
}) => {
  const baseStyles = "relative h-16 sm:h-20 rounded-2xl text-xl sm:text-2xl font-medium transition-all active:scale-95 flex items-center justify-center select-none shadow-sm";
  
  const variants = {
    default: "bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-700",
    primary: "bg-blue-100 text-blue-700 dark:bg-slate-700 dark:text-cyan-400 font-bold", // Operators
    secondary: "bg-slate-300 text-slate-900 dark:bg-slate-600 dark:text-slate-50", // Top row
    accent: "bg-orange-500 text-white dark:bg-orange-600 hover:bg-orange-600 dark:hover:bg-orange-700 font-bold text-2xl", // Equals
  };

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    // Basic long press implementation could go here with timers
    // For now relying on native feel or separate handlers if needed
  };
  
  // Simple long press simulation using timeout
  const handleMouseDown = () => {
     if(onLongPress) {
         const t = setTimeout(onLongPress, 500);
         // @ts-ignore
         window._longPressTimer = t;
     }
  };
  const handleMouseUp = () => {
      // @ts-ignore
      if(window._longPressTimer) clearTimeout(window._longPressTimer);
  };

  return (
    <button
      onClick={onClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      className={`${baseStyles} ${variants[variant]} ${doubleWidth ? 'col-span-2 w-full' : ''} ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;