import { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import BusinessDirectory from './components/BusinessDirectory';
import CardGenerator from './components/CardGenerator';
import Sidebar from './components/Sidebar';
import { getAuthData, clearAuthData } from './api/auth';

interface CardData {
  name: string;
  title: string;
  company: string;
  tagline: string;
  profilePic: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  address: string;
  about: string;
  services: string[];
  portfolio: Array<{ title: string; description: string; image: string }>;
  appointments: Array<{ day: string; time: string; available: boolean }>;
  appDownload: {
    appName: string;
    description: string;
    playStoreUrl: string;
    appStoreUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
  };
  contactForm: {
    title: string;
    description: string;
    fields: string[];
  };
}

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [submissionId, setSubmissionId] = useState<string | undefined>(undefined);
  const [customizedCardId, setCustomizedCardId] = useState<string | undefined>(undefined);

  useEffect(() => {
    // Check if user is already authenticated
    const authData = getAuthData();
    if (authData?.isAuthenticated) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    clearAuthData();
    setIsAuthenticated(false);
    setCurrentPage('dashboard');
    setCardData(null);
    setSubmissionId(undefined);
    setCustomizedCardId(undefined);
  };

  const handleEditCard = (data: CardData, submissionId?: string, customizedCardId?: string) => {
    console.log('App - handleEditCard called with:');
    console.log('  submissionId:', submissionId);
    console.log('  customizedCardId:', customizedCardId);
    setCardData(data);
    setSubmissionId(submissionId);
    setCustomizedCardId(customizedCardId);
    setCurrentPage('generator');
  };

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'directory':
        return <BusinessDirectory onEditCard={handleEditCard} />;
      case 'generator':
        return <CardGenerator initialData={cardData || undefined} submissionId={submissionId} customizedCardId={customizedCardId} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto">
        {renderCurrentPage()}
      </main>
    </div>
  );
};

export default App;