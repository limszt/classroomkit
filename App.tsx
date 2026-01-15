
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { QRGenerator } from './components/QRGenerator';
import { RandomPicker } from './components/RandomPicker';
import { Timer } from './components/Timer';
import { DiceRoller } from './components/DiceRoller';
import { QrCode, UserCheck, Timer as TimerIcon, Dices, ChevronRight } from 'lucide-react';

type AppView = 'home' | 'qr' | 'picker' | 'timer' | 'dice';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');

  const renderContent = () => {
    switch (view) {
      case 'qr':
        return <QRGenerator />;
      case 'picker':
        return <RandomPicker />;
      case 'timer':
        return <Timer />;
      case 'dice':
        return <DiceRoller />;
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto p-4">
            <MenuCard
              title="QR 생성기"
              description="URL을 입력하여 QR 코드를 즉석에서 만듭니다."
              icon={<QrCode className="w-12 h-12 text-blue-500" />}
              onClick={() => setView('qr')}
              bgColor="bg-blue-50"
              hoverColor="hover:bg-blue-100"
            />
            <MenuCard
              title="랜덤 뽑기"
              description="명단을 입력하고 무작위로 학생을 선정합니다."
              icon={<UserCheck className="w-12 h-12 text-green-500" />}
              onClick={() => setView('picker')}
              bgColor="bg-green-50"
              hoverColor="hover:bg-green-100"
            />
            <MenuCard
              title="스탑워치/타이머"
              description="1~60분 설정을 통한 정밀한 시간 관리 도구."
              icon={<TimerIcon className="w-12 h-12 text-orange-500" />}
              onClick={() => setView('timer')}
              bgColor="bg-orange-50"
              hoverColor="hover:bg-orange-100"
            />
            <MenuCard
              title="주사위 뽑기"
              description="화면 속 주사위를 굴려 무작위 수를 뽑습니다."
              icon={<Dices className="w-12 h-12 text-purple-500" />}
              onClick={() => setView('dice')}
              bgColor="bg-purple-50"
              hoverColor="hover:bg-purple-100"
            />
          </div>
        );
    }
  };

  return (
    <Layout currentView={view} onHomeClick={() => setView('home')}>
      {renderContent()}
    </Layout>
  );
};

interface MenuCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  bgColor: string;
  hoverColor: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ title, description, icon, onClick, bgColor, hoverColor }) => {
  return (
    <button
      onClick={onClick}
      className={`${bgColor} ${hoverColor} p-8 rounded-2xl shadow-sm border border-transparent transition-all duration-200 text-left flex items-center group relative overflow-hidden`}
    >
      <div className="mr-6 bg-white p-4 rounded-xl shadow-sm">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
      <ChevronRight className="w-6 h-6 text-gray-400 group-hover:translate-x-1 transition-transform" />
    </button>
  );
};

export default App;
