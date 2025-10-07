import React, { useState } from 'react';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../types';
import { Globe, User, Menu, X, QrCode } from 'lucide-react';

type ViewType = 'home' | 'category' | 'exhibitions' | 'events' | 'magazine' | 'scan' | 'visit' | 'tours' | 'collections' | 'profile' | 'history';

interface HeaderProps {
  onNavigate: (view: ViewType) => void;
  currentView: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const languageOptions = [
    { value: 'fr' as Language, label: 'FR' },
    { value: 'en' as Language, label: 'EN' },
    { value: 'wo' as Language, label: 'WO' }
  ];

  const handleLanguageToggle = () => {
    const currentIndex = languageOptions.findIndex(opt => opt.value === language);
    const nextIndex = (currentIndex + 1) % languageOptions.length;
    setLanguage(languageOptions[nextIndex].value);
  };

  const currentLanguage = languageOptions.find(opt => opt.value === language);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-2 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 bg-gradient-to-br from-[#93441A] to-[#B67332] rounded-full flex items-center justify-center">
              <span className="text-white text-sm">M</span>
            </div>
            <h1 className="text-sm whitespace-nowrap">
              {t('museum.title')}
            </h1>
          </div>
          
          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto ml-2">
            <Button
              variant={currentView === 'home' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('home')}
            >
              {t('nav.home')}
            </Button>
            <Button
              variant={currentView === 'history' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('history')}
            >
              Histoire du Musée
            </Button>
            <Button
              variant={currentView === 'collections' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('collections')}
            >
              Collections
            </Button>
            <Button
              variant={currentView === 'exhibitions' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('exhibitions')}
            >
              {t('nav.exhibitions')}
            </Button>
            <Button
              variant={currentView === 'events' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('events')}
            >
              {t('nav.events')}
            </Button>
            <Button
              variant={currentView === 'magazine' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('magazine')}
            >
              {t('nav.magazine')}
            </Button>
            <Button
              variant={currentView === 'scan' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('scan')}
            >
              {t('nav.scan')}
            </Button>
            <Button
              variant={currentView === 'tours' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('tours')}
            >
              {t('tour.title')}
            </Button>
            <Button
              variant={currentView === 'visit' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('visit')}
            >
              {t('nav.visit')}
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleLanguageToggle}
            className="h-8 text-sm gap-1"
          >
            <Globe className="w-3 h-3" />
            {currentLanguage?.label}
          </Button>
          <Button
            variant={currentView === 'profile' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onNavigate('profile')}
            className="w-8 h-8 p-0"
          >
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};