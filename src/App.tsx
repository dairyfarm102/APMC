import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import ProductDetail from './components/ProductDetail';
import SellPage from './components/SellPage';
import ProfilePage from './components/ProfilePage';
import AuthForms from './components/AuthForms';
import { products } from './data/mockData';
import { Language, getTranslation, translations } from './utils/translations';

type Page = 'home' | 'sell' | 'profile' | 'product' | 'login' | 'signup';

interface NavigationData {
  productId?: string;
}

function App() {
  const [currentPage, setCurrentPage] = React.useState<Page>('home');
  const [navigationData, setNavigationData] = React.useState<NavigationData | null>(null);
  const [language, setLanguage] = React.useState<Language>('en');
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<'login' | 'signup'>('login');

  // Get translations for current language
  const getTranslations = () => {
    return Object.keys(translations.en).reduce((acc, key) => {
      acc[key] = getTranslation(key, language);
      return acc;
    }, {} as Record<string, string>);
  };

  const currentTranslations = getTranslations();

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as Page);
    setNavigationData(data || null);
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const handleAuthAction = (action: 'login' | 'signup' | 'logout') => {
    if (action === 'logout') {
      setIsAuthenticated(false);
      setCurrentPage('home');
    } else {
      setAuthMode(action);
      setCurrentPage(action);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleAuthClose = () => {
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <LandingPage
            products={products}
            language={language}
            onNavigate={handleNavigate}
            translations={currentTranslations}
          />
        );
      
      case 'product':
        const productId = navigationData?.productId;
        const product = products.find(p => p.id === productId);
        if (!product) {
          return <div>Product not found</div>;
        }
        return (
          <ProductDetail
            product={product}
            translations={currentTranslations}
            onBack={() => handleNavigate('home')}
            onNavigate={handleNavigate}
          />
        );
      
      case 'sell':
        return (
          <SellPage
            products={products}
            translations={currentTranslations}
          />
        );
      
      case 'profile':
        if (!isAuthenticated) {
          handleAuthAction('login');
          return null;
        }
        return (
          <ProfilePage
            translations={currentTranslations}
          />
        );
      
      case 'login':
      case 'signup':
        return (
          <AuthForms
            mode={authMode}
            translations={currentTranslations}
            onAuthSuccess={handleAuthSuccess}
            onSwitchMode={setAuthMode}
            onClose={handleAuthClose}
          />
        );
      
      default:
        return (
          <LandingPage
            products={products}
            language={language}
            onNavigate={handleNavigate}
            translations={currentTranslations}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        language={language}
        isAuthenticated={isAuthenticated}
        onNavigate={handleNavigate}
        onLanguageChange={handleLanguageChange}
        onAuthAction={handleAuthAction}
        translations={currentTranslations}
      />
      
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      
      {currentPage !== 'login' && currentPage !== 'signup' && (
        <Footer translations={currentTranslations} />
      )}
    </div>
  );
}

export default App;