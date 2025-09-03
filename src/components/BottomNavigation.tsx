import React, { useState } from 'react';
import { Home, CreditCard, Bell, User } from 'lucide-react';

interface BottomNavigationProps {
  onViewChange: (view: 'dashboard' | 'form' | 'profile' | 'notifications') => void;
}

export function BottomNavigation({ onViewChange }: BottomNavigationProps) {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { icon: Home, label: 'Home', key: 'home', view: 'dashboard' as const },
    { icon: CreditCard, label: 'Pinjaman', key: 'pinjaman', view: 'dashboard' as const },
    { icon: Bell, label: 'Notifikasi', key: 'notifikasi', view: 'notifications' as const },
    { icon: User, label: 'Profil', key: 'profil', view: 'profile' as const },
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    setActiveTab(item.key);
    onViewChange(item.view);
  };

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200">
      <div className="grid grid-cols-4 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => handleNavClick(item)}
              className={`flex flex-col items-center py-2 ${
                activeTab === item.key ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}