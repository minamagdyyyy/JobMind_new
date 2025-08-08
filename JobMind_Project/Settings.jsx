import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Bell, 
  Shield, 
  Moon, 
  Sun,
  Mail,
  Smartphone
} from 'lucide-react';

const Settings = ({ user, language, onLanguageChange, onThemeChange }) => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    jobAlerts: true,
    marketingEmails: false,
    darkMode: false,
    autoSave: true
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      // In a real application, fetch from API
      const savedSettings = localStorage.getItem('jobmind_settings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings(parsedSettings);
        
        // Apply dark mode if enabled
        if (parsedSettings.darkMode) {
          document.documentElement.classList.add('dark');
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveSettings = async () => {
    setLoading(true);
    
    try {
      // Save to localStorage (in real app, save to API)
      localStorage.setItem('jobmind_settings', JSON.stringify(settings));
      
      // Apply theme changes
      if (settings.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // Notify parent component about theme change
      if (onThemeChange) {
        onThemeChange(settings.darkMode ? 'dark' : 'light');
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const translations = {
    en: {
      title: 'Settings',
      subtitle: 'Manage your account preferences',
      language: 'Language & Region',
      notifications: 'Notifications',
      privacy: 'Privacy & Security',
      appearance: 'Appearance',
      emailNotifications: 'Email Notifications',
      emailNotificationsDesc: 'Receive updates via email',
      pushNotifications: 'Push Notifications',
      pushNotificationsDesc: 'Get instant notifications',
      jobAlerts: 'Job Alerts',
      jobAlertsDesc: 'Notify me about relevant job opportunities',
      marketingEmails: 'Marketing Emails',
      marketingEmailsDesc: 'Receive promotional content',
      darkMode: 'Dark Mode',
      darkModeDesc: 'Use dark theme',
      autoSave: 'Auto Save',
      autoSaveDesc: 'Automatically save your work',
      changeLanguage: 'Change Language',
      currentLanguage: 'Current Language',
      english: 'English',
      arabic: 'العربية',
      saveChanges: 'Save Changes'
    },
    ar: {
      title: 'الإعدادات',
      subtitle: 'إدارة تفضيلات حسابك',
      language: 'اللغة والمنطقة',
      notifications: 'الإشعارات',
      privacy: 'الخصوصية والأمان',
      appearance: 'المظهر',
      emailNotifications: 'إشعارات البريد الإلكتروني',
      emailNotificationsDesc: 'تلقي التحديثات عبر البريد الإلكتروني',
      pushNotifications: 'الإشعارات الفورية',
      pushNotificationsDesc: 'تلقي إشعارات فورية',
      jobAlerts: 'تنبيهات الوظائف',
      jobAlertsDesc: 'إشعاري بفرص العمل ذات الصلة',
      marketingEmails: 'رسائل التسويق',
      marketingEmailsDesc: 'تلقي المحتوى الترويجي',
      darkMode: 'الوضع المظلم',
      darkModeDesc: 'استخدام المظهر المظلم',
      autoSave: 'الحفظ التلقائي',
      autoSaveDesc: 'حفظ عملك تلقائياً',
      changeLanguage: 'تغيير اللغة',
      currentLanguage: 'اللغة الحالية',
      english: 'English',
      arabic: 'العربية',
      saveChanges: 'حفظ التغييرات'
    }
  };

  const t = translations[language];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    
    // Apply dark mode immediately when toggled
    if (key === 'darkMode') {
      if (value) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // Notify parent component about theme change
      if (onThemeChange) {
        onThemeChange(value ? 'dark' : 'light');
      }
    }
  };

  const handleLanguageToggle = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en';
    onLanguageChange(newLanguage);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gray-500 to-blue-500 rounded-2xl mb-4">
          <SettingsIcon className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="space-y-6">
        {/* Language & Region */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="w-5 h-5" />
              <span>{t.language}</span>
            </CardTitle>
            <CardDescription>Choose your preferred language and region settings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">{t.currentLanguage}</h4>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? t.english : t.arabic}
                </p>
              </div>
              <Button onClick={handleLanguageToggle} variant="outline">
                {t.changeLanguage}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>{t.notifications}</span>
            </CardTitle>
            <CardDescription>Manage how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-900">{t.emailNotifications}</h4>
                  <p className="text-sm text-gray-600">{t.emailNotificationsDesc}</p>
                </div>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-900">{t.pushNotifications}</h4>
                  <p className="text-sm text-gray-600">{t.pushNotificationsDesc}</p>
                </div>
              </div>
              <Switch
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-900">{t.jobAlerts}</h4>
                  <p className="text-sm text-gray-600">{t.jobAlertsDesc}</p>
                </div>
              </div>
              <Switch
                checked={settings.jobAlerts}
                onCheckedChange={(checked) => handleSettingChange('jobAlerts', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-900">{t.marketingEmails}</h4>
                  <p className="text-sm text-gray-600">{t.marketingEmailsDesc}</p>
                </div>
              </div>
              <Switch
                checked={settings.marketingEmails}
                onCheckedChange={(checked) => handleSettingChange('marketingEmails', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sun className="w-5 h-5" />
              <span>{t.appearance}</span>
            </CardTitle>
            <CardDescription>Customize the look and feel of the application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {settings.darkMode ? (
                  <Moon className="w-5 h-5 text-gray-500" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-500" />
                )}
                <div>
                  <h4 className="font-medium text-gray-900">{t.darkMode}</h4>
                  <p className="text-sm text-gray-600">{t.darkModeDesc}</p>
                </div>
              </div>
              <Switch
                checked={settings.darkMode}
                onCheckedChange={(checked) => handleSettingChange('darkMode', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <SettingsIcon className="w-5 h-5 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-900">{t.autoSave}</h4>
                  <p className="text-sm text-gray-600">{t.autoSaveDesc}</p>
                </div>
              </div>
              <Switch
                checked={settings.autoSave}
                onCheckedChange={(checked) => handleSettingChange('autoSave', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>{t.privacy}</span>
            </CardTitle>
            <CardDescription>Manage your privacy and security preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Two-Factor Authentication
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Download My Data
              </Button>
              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button 
            onClick={saveSettings}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 px-8"
          >
            {loading ? 'Saving...' : t.saveChanges}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

