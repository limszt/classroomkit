
import React, { useState, useCallback } from 'react';
import { Play, RotateCcw, UserPlus, ClipboardList, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export const RandomPicker: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [candidates, setCandidates] = useState<string[]>([]);
  const [selectedHistory, setSelectedHistory] = useState<string[]>([]);
  const [lastSelected, setLastSelected] = useState<string | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  const applyList = () => {
    const list = inputText
      .split(/[\n,]/)
      .map(name => name.trim())
      .filter(name => name.length > 0);
    setCandidates(list);
    setSelectedHistory([]);
    setLastSelected(null);
  };

  const remaining = candidates.filter(c => !selectedHistory.includes(c));

  const pickOne = useCallback(() => {
    if (remaining.length === 0) return;
    
    setIsPicking(true);
    let count = 0;
    const interval = setInterval(() => {
      const tempIdx = Math.floor(Math.random() * remaining.length);
      setLastSelected(remaining[tempIdx]);
      count++;
      
      if (count > 20) {
        clearInterval(interval);
        const finalIdx = Math.floor(Math.random() * remaining.length);
        const finalPick = remaining[finalIdx];
        setLastSelected(finalPick);
        setSelectedHistory(prev => [...prev, finalPick]);
        setIsPicking(false);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 50);
  }, [remaining]);

  const resetSelection = () => {
    setSelectedHistory([]);
    setLastSelected(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Input Section */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList className="w-5 h-5 text-blue-500" />
            <h3 className="font-bold text-slate-800">명단 입력 (엔터/콤마 구분)</h3>
          </div>
          <textarea
            className="w-full h-64 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-sm"
            placeholder="학생 이름을 입력하거나 엑셀에서 복사해서 붙여넣으세요."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            onClick={applyList}
            className="w-full mt-4 bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            명단 적용하기
          </button>
        </div>
      </div>

      {/* Picking Section */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center justify-center relative min-h-[400px]">
          {candidates.length === 0 ? (
            <div className="text-center text-slate-400">
              <ClipboardList className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>왼쪽에서 명단을 입력하고 적용해 주세요.</p>
            </div>
          ) : (
            <>
              <div className="absolute top-6 left-8 flex items-center gap-4 text-sm">
                <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-bold">남은 인원: {remaining.length}명</div>
                <div className="bg-slate-50 text-slate-600 px-3 py-1 rounded-full font-bold">전체: {candidates.length}명</div>
              </div>

              <div className={`text-7xl md:text-8xl font-black text-center transition-all ${isPicking ? 'scale-110 text-blue-500' : 'text-slate-800'}`}>
                {lastSelected || "???"}
              </div>

              {lastSelected && !isPicking && (
                <div className="mt-8 flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-full">
                  <Trophy className="w-5 h-5" />
                  <span>당첨되었습니다!</span>
                </div>
              )}

              <div className="mt-12 flex gap-4 w-full max-w-sm">
                <button
                  disabled={isPicking || remaining.length === 0}
                  onClick={pickOne}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-300 disabled:to-slate-400 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                >
                  <Play className="w-6 h-6 fill-current" />
                  {remaining.length === 0 ? '모두 뽑았습니다' : '뽑기 시작!'}
                </button>
                <button
                  onClick={resetSelection}
                  className="p-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors"
                  title="다시 뽑기 (명단 복구)"
                >
                  <RotateCcw className="w-6 h-6 text-slate-500" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* History Section */}
        {selectedHistory.length > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h4 className="text-sm font-bold text-slate-500 mb-4 flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              이미 선정된 학생들
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedHistory.map((name, i) => (
                <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-lg font-medium">
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
