import React from 'react';
import { ArrowLeft, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { UserData } from '../App';

interface HeaderProps {
  currentView: 'dashboard' | 'form' | 'profile' | 'notifications';
  onGoBack: () => void;
  userData: UserData | null;
  onLogout: () => void;
  onProfileClick: () => void;
}

export function Header({ currentView, onGoBack, userData, onLogout, onProfileClick }: HeaderProps) {
  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Dashboard';
      case 'form': return 'Formulir Pinjaman';
      case 'profile': return 'Profil';
      case 'notifications': return 'Notifikasi';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={onGoBack}
          className="p-2 rounded-lg hover:bg-purple-500 transition-colors text-white hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="text-center">
          <h1 className="text-lg font-semibold">Kocek Mobile</h1>
          <p className="text-xs opacity-80">{getViewTitle()}</p>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="p-2 rounded-lg hover:bg-purple-500 transition-colors text-white hover:text-white"
            >
              <User className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-2 py-1.5 text-sm">
              <p className="font-medium">{userData?.fullName}</p>
              <p className="text-xs text-gray-500">{userData?.email}</p>
            </div>
            <DropdownMenuItem onClick={onProfileClick}>
              <User className="w-4 h-4 mr-2" />
              Profil
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}