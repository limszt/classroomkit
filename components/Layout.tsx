
import React from 'react';
import { Home } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  onHomeClick: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onHomeClick }) => {
  const titles: Record<string, string> = {
    home: "에듀툴킷 (Edu-Toolkit)",
    qr: "QR 생성기",
    picker: "랜덤 명단 뽑기",
    timer: "스탑워치",
    dice: "주사위 뽑기"
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            {titles[currentView] || "에듀툴킷"}
          </h1>
          {currentView !== 'home' && (
            <button
              onClick={onHomeClick}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-medium"
            >
              <Home className="w-4 h-4" />
              <span>홈으로</span>
            </button>
          )}
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-6 animate-in fade-in duration-300">
        {children}
      </main>
      <footer className="py-8 text-center text-slate-400 text-sm">
        &copy; 2024 Edu-Toolkit for Classroom. All rights reserved.
      </footer>
    </div>
  );
};
