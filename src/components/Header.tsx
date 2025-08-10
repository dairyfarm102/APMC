import React from 'react';
import { Menu, User, Globe } from 'lucide-react';
import { Language } from '../utils/translations';

interface HeaderProps {
  currentPage: string;
  language: Language;
  isAuthenticated: boolean;
  onNavigate: (page: string) => void;
  onLanguageChange: (lang: Language) => void;
  onAuthAction: (action: 'login' | 'signup' | 'logout') => void;
  translations: Record<string, string>;
}

const Header: React.FC<HeaderProps> = ({
  currentPage,
  language,
  isAuthenticated,
  onNavigate,
  onLanguageChange,
  onAuthAction,
  translations
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isLangOpen, setIsLangOpen] = React.useState(false);

  const navItems = [
    { key: 'home', label: translations.home },
    { key: 'sell', label: translations.sell },
    { key: 'profile', label: translations.profile }
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-shadow duration-200">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-green-800">APMC Market</h1>
              <p className="text-xs text-green-600">Agricultural Prices</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  currentPage === item.key
                    ? 'text-green-700 bg-green-50 border-b-2 border-green-500'
                    : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gray-200 hover:border-green-300 transition-colors duration-200"
              >
                <Globe className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">
                  {languages.find(l => l.code === language)?.flag}
                </span>
              </button>
              
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange(lang.code as Language);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-green-50 transition-colors duration-150 ${
                        language === lang.code ? 'bg-green-50 text-green-700' : 'text-gray-700'
                      }`}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onNavigate('profile')}
                  className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors duration-200"
                >
                  <User className="w-5 h-5 text-green-700" />
                </button>
                <button
                  onClick={() => onAuthAction('logout')}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-green-700 transition-colors duration-200"
                >
                  {translations.logout}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <button
                  onClick={() => onAuthAction('login')}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-green-700 transition-colors duration-200"
                >
                  {translations.login}
                </button>
                <button
                  onClick={() => onAuthAction('signup')}
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  {translations.signup}
                </button>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-green-700 hover:bg-green-50 transition-colors duration-200"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentPage === item.key
                      ? 'text-green-700 bg-green-50'
                      : 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              {!isAuthenticated && (
                <div className="pt-2 border-t border-gray-200 space-y-2">
                  <button
                    onClick={() => {
                      onAuthAction('login');
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 rounded-md transition-colors duration-200"
                  >
                    {translations.login}
                  </button>
                  <button
                    onClick={() => {
                      onAuthAction('signup');
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md transition-colors duration-200"
                  >
                    {translations.signup}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-25"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;