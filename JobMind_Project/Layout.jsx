import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  FileText, 
  MessageSquare, 
  Star, 
  CreditCard, 
  FileEdit, 
  User, 
  Settings, 
  LogOut,
  Menu,
  X,
  Globe
} from 'lucide-react';

const Layout = ({ children, user, language, onLanguageChange, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const translations = {
    en: {
      dashboard: 'Dashboard',
      cvScanner: 'CV Scanner',
      chatCV: 'ChatCV',
      reviewMe: 'Review Me',
      pricing: 'Pricing',
      cvBuilder: 'CV Builder',
      payment: 'Payment',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      hello: 'Hello',
      menu: 'Menu'
    },
    ar: {
      dashboard: 'الرئيسية',
      cvScanner: 'ماسح السيرة الذاتية',
      chatCV: 'مساعد السيرة الذاتية',
      reviewMe: 'مراجعة السيرة',
      pricing: 'خطط الأسعار',
      cvBuilder: 'منشئ السيرة الذاتية',
      payment: 'الدفع',
      profile: 'الملف الشخصي',
      settings: 'الإعدادات',
      logout: 'تسجيل الخروج',
      hello: 'مرحباً',
      menu: 'القائمة'
    }
  };

  const t = translations[language];

  const navigationItems = [
    { path: '/dashboard', icon: Home, label: t.dashboard },
    { path: '/cv-scanner', icon: FileText, label: t.cvScanner },
    { path: '/chat-cv', icon: MessageSquare, label: t.chatCV },
    { path: '/review-me', icon: Star, label: t.reviewMe },
    { path: '/pricing', icon: CreditCard, label: t.pricing },
    { path: '/cv-builder', icon: FileEdit, label: t.cvBuilder },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleLanguageToggle = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en';
    onLanguageChange(newLanguage);
    setShowLanguageMenu(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Improved Header - Less Cluttered */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img 
                  src="/logo.png" 
                  alt="JobMind Logo" 
                  className="w-8 h-8 object-contain"
                />
                <h1 className="text-xl font-bold text-gray-900">JobMind</h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleNavigation(item.path)}
                    className={`flex items-center space-x-2 ${
                      isActive 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </Button>
                );
              })}
            </nav>

            {/* User Menu and Language Switcher */}
            <div className="flex items-center space-x-3">
              {/* Simplified Language Switcher */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-900"
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-sm font-medium">{language.toUpperCase()}</span>
                </Button>
                
                {showLanguageMenu && (
                  <div className="absolute right-0 mt-2 w-24 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <button
                      onClick={handleLanguageToggle}
                      className="w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                    >
                      {language === 'en' ? 'العربية' : 'English'}
                    </button>
                  </div>
                )}
              </div>

              {/* User Profile */}
              <div className="hidden md:flex items-center space-x-3">
                <span className="text-sm text-gray-600">
                  {t.hello}, {user?.name || 'User'}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/profile')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <User className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/settings')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <Settings className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLogout}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-gray-600 hover:text-gray-900"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-3 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleNavigation(item.path)}
                    className={`w-full justify-start space-x-3 ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Button>
                );
              })}
              
              {/* Mobile User Actions */}
              <div className="pt-3 border-t border-gray-200 space-y-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigation('/profile')}
                  className="w-full justify-start space-x-3 text-gray-600 hover:text-gray-900"
                >
                  <User className="w-4 h-4" />
                  <span>{t.profile}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigation('/settings')}
                  className="w-full justify-start space-x-3 text-gray-600 hover:text-gray-900"
                >
                  <Settings className="w-4 h-4" />
                  <span>{t.settings}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLogout}
                  className="w-full justify-start space-x-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.logout}</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};

export default Layout;

