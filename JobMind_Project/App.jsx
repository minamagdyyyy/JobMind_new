import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import components
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import CVScanner from './components/CVScanner';
import ChatCV from './components/ChatCV';
import ReviewMe from './components/ReviewMe';
import PricingPlans from './components/PricingPlans';
import CVBuilder from './components/CVBuilder';
import PaymentMethods from './components/PaymentMethods';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [language, setLanguage] = useState('en');
  const [user, setUser] = useState(null);

  // Check for existing authentication on app load
  useEffect(() => {
    const token = localStorage.getItem('jobmind_token');
    const userData = localStorage.getItem('jobmind_user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  // Handle login
  const handleLogin = (userData, token) => {
    localStorage.setItem('jobmind_token', token);
    localStorage.setItem('jobmind_user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('jobmind_token');
    localStorage.removeItem('jobmind_user');
    setIsAuthenticated(false);
    setUser(null);
  };

  // Handle language change
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('jobmind_language', newLanguage);
    
    // Update document direction for RTL support
    document.documentElement.dir = newLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLanguage;
  };

  // Load saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('jobmind_language') || 'en';
    setLanguage(savedLanguage);
    document.documentElement.dir = savedLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = savedLanguage;
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={
              !isAuthenticated ? (
                <LoginPage 
                  onLogin={handleLogin}
                  language={language}
                  onLanguageChange={handleLanguageChange}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/*" 
            element={
              isAuthenticated ? (
                <Layout 
                  user={user}
                  language={language}
                  onLanguageChange={handleLanguageChange}
                  onLogout={handleLogout}
                >
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard user={user} language={language} />} />
                    <Route path="/cv-scanner" element={<CVScanner language={language} />} />
                    <Route path="/chat-cv" element={<ChatCV language={language} />} />
                    <Route path="/review-me" element={<ReviewMe language={language} />} />
                    <Route path="/pricing" element={<PricingPlans language={language} />} />
                    <Route path="/cv-builder" element={<CVBuilder language={language} />} />
                    <Route path="/payment" element={<PaymentMethods language={language} />} />
                    <Route path="/profile" element={<Profile user={user} language={language} />} />
                    <Route path="/settings" element={<Settings user={user} language={language} onLanguageChange={handleLanguageChange} />} />
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </Layout>
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

