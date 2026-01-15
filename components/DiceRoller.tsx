
import React, { useState } from 'react';
import { RefreshCw, Zap } from 'lucide-react';

export const DiceRoller: React.FC = () => {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);

  const roll = () => {
    if (isRolling) return;
    setIsRolling(true);
    
    let count = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      count++;
      if (count > 15) {
        clearInterval(interval);
        setDiceValue(Math.floor(Math.random() * 6) + 1);
        setIsRolling(false);
      }
    }, 80);
  };

  const renderDots = (value: number) => {
    const dotStyles: Record<number, string[]> = {
      1: ['justify-center items-center'],
      2: ['justify-between h-full'],
      3: ['justify-between h-full flex-col'],
      4: ['justify-between h-full flex-col'],
      5: ['justify-between h-full flex-col'],
      6: ['justify-between h-full flex-col'],
    };

    const dots = Array.from({ length: value });

    // Custom rendering for each dice face to look real
    switch (value) {
      case 1:
        return <div className="w-full h-full flex justify-center items-center"><div className="w-6 h-6 bg-red-500 rounded-full" /></div>;
      case 2:
        return (
          <div className="w-full h-full flex flex-col justify-between p-2">
            <div className="flex justify-start"><div className="w-4 h-4 bg-slate-800 rounded-full" /></div>
            <div className="flex justify-end"><div className="w-4 h-4 bg-slate-800 rounded-full" /></div>
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full flex flex-col justify-between p-2">
            <div className="flex justify-start"><div className="w-4 h-4 bg-slate-800 rounded-full" /></div>
            <div className="flex justify-center"><div className="w-4 h-4 bg-slate-800 rounded-full" /></div>
            <div className="flex justify-end"><div className="w-4 h-4 bg-slate-800 rounded-full" /></div>
          </div>
        );
      case 4:
        return (
          <div className="w-full h-full flex flex-col justify-between p-2">
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
          </div>
        );
      case 5:
        return (
          <div className="w-full h-full flex flex-col justify-between p-2">
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
            <div className="flex justify-center">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
          </div>
        );
      case 6:
        return (
          <div className="w-full h-full flex flex-col justify-between p-2">
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
            <div className="flex justify-between">
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
              <div className="w-4 h-4 bg-slate-800 rounded-full" />
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center max-w-md mx-auto py-12">
      <div className="dice-container mb-16">
        <div 
          className={`dice w-40 h-40 bg-white rounded-[2rem] shadow-2xl border-2 border-slate-100 p-4 relative cursor-pointer
            ${isRolling ? 'animate-bounce' : ''}`}
          style={{ transform: isRolling ? `rotate(${Math.random() * 360}deg)` : 'rotate(0deg)' }}
          onClick={roll}
        >
          {renderDots(diceValue)}
        </div>
      </div>

      <div className="text-4xl font-black text-slate-800 mb-8 bg-slate-100 px-8 py-3 rounded-2xl">
        {diceValue}
      </div>

      <button
        disabled={isRolling}
        onClick={roll}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6 rounded-3xl shadow-xl shadow-indigo-200 flex items-center justify-center gap-3 text-xl transition-all transform active:scale-95 disabled:opacity-50"
      >
        <Zap className={`w-6 h-6 fill-current ${isRolling ? 'animate-spin' : ''}`} />
        주사위 굴리기
      </button>

      <p className="mt-6 text-slate-400 text-sm font-medium">주사위나 버튼을 눌러보세요!</p>
    </div>
  );
};
