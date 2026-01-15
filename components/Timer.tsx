
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Square, Bell, RotateCcw } from 'lucide-react';

export const Timer: React.FC = () => {
  const [minutesInput, setMinutesInput] = useState(1);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Basic oscillator beep if no audio file is provided
    audioRef.current = new Audio();
  }, []);

  const playBeep = () => {
    const context = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, context.currentTime);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start();
    osc.stop(context.currentTime + 1);
  };

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsFinished(true);
      playBeep();
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleStart = () => {
    if (timeLeft === 0) setTimeLeft(minutesInput * 60);
    setIsActive(true);
    setIsFinished(false);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleStop = () => {
    setIsActive(false);
    setTimeLeft(minutesInput * 60);
    setIsFinished(false);
  };

  const setFixedTime = (mins: number) => {
    setMinutesInput(mins);
    setTimeLeft(mins * 60);
    setIsActive(false);
    setIsFinished(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (minutesInput * 60)) * 100;

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto">
      <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 w-full flex flex-col items-center text-center relative overflow-hidden">
        
        {/* Progress bar background */}
        <div className="absolute top-0 left-0 h-1.5 bg-slate-100 w-full">
            <div 
              className="h-full bg-blue-500 transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
        </div>

        <div className="mb-8">
          <label className="block text-slate-400 font-bold mb-4 uppercase tracking-widest text-sm">Timer Display</label>
          <div className={`text-[120px] font-mono font-black tabular-nums leading-none ${isFinished ? 'animate-pulse text-red-500' : 'text-slate-800'}`}>
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[1, 5, 10, 20, 30, 60].map(m => (
            <button
              key={m}
              onClick={() => setFixedTime(m)}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${minutesInput === m ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {m}분
            </button>
          ))}
        </div>

        <div className="flex gap-4 w-full max-w-sm">
          {!isActive ? (
            <button
              onClick={handleStart}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-2xl shadow-xl shadow-blue-200 transition-all flex items-center justify-center"
            >
              <Play className="w-8 h-8 fill-current" />
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-2xl shadow-xl shadow-orange-200 transition-all flex items-center justify-center"
            >
              <Pause className="w-8 h-8 fill-current" />
            </button>
          )}
          <button
            onClick={handleStop}
            className="px-8 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-all flex items-center justify-center"
          >
            <Square className="w-6 h-6 fill-current" />
          </button>
        </div>

        {isFinished && (
          <div className="mt-8 flex items-center gap-2 text-red-600 font-bold animate-bounce">
            <Bell className="w-6 h-6" />
            시간이 다 되었습니다!
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center w-full max-w-md">
        <label className="text-sm font-bold text-slate-400 mb-2">분 직접 설정 (1~60)</label>
        <input
          type="range"
          min="1"
          max="60"
          value={minutesInput}
          onChange={(e) => setFixedTime(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between w-full mt-2 text-xs text-slate-400 font-mono">
          <span>1M</span>
          <span>15M</span>
          <span>30M</span>
          <span>45M</span>
          <span>60M</span>
        </div>
      </div>
    </div>
  );
};
