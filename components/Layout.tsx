
import React from 'react';
import { View } from '../types';
import { ICONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  onViewChange: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  const navItems = [
    { id: View.HOME, label: 'الرئيسية', icon: ICONS.Home },
    { id: View.AZKAR, label: 'الأذكار', icon: ICONS.Azkar },
    { id: View.IMSAKIYA, label: 'الإمساكية', icon: () => <span className="text-xl">📅</span> },
    { id: View.MUSHAF, label: 'المصحف', icon: ICONS.Mushaf },
    { id: View.TASBEEH, label: 'المسبحة', icon: ICONS.Tasbeeh },
    { id: View.SERVICES, label: 'الخدمات', icon: ICONS.Services },
  ];

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative bg-white pb-20 overflow-x-hidden">
      <main className="flex-1 w-full px-4 pt-6">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-md border-t border-red-100 flex items-center justify-around py-3 px-2 z-50">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                isActive ? 'text-red-700 scale-110' : 'text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-2xl transition-colors ${isActive ? 'bg-red-50' : ''}`}>
                <item.icon />
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
