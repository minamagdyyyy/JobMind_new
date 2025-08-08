import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  Globe
} from 'lucide-react';

const LoginPage = ({ onLogin, language, onLanguageChange }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const translations = {
    en: {
      welcome: 'Welcome to JobMind',
      subtitle: 'AI-Powered Career Assistant',
      login: 'Login',
      register: 'Register',
      email: 'Email address',
      password: 'Password',
      forgotPassword: 'Forgot Password?',
      continueWith: 'Or continue with',
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      signUp: 'Sign up',
      signIn: 'Sign in',
      google: 'Google',
      linkedin: 'LinkedIn',
      facebook: 'Facebook',
      twitter: 'Twitter',
      loginSuccess: 'Login successful!',
      invalidCredentials: 'Invalid email or password',
      fillAllFields: 'Please fill in all fields'
    },
    ar: {
      welcome: 'مرحباً بك في JobMind',
      subtitle: 'مساعد مهني مدعوم بالذكاء الاصطناعي',
      login: 'تسجيل الدخول',
      register: 'إنشاء حساب',
      email: 'عنوان البريد الإلكتروني',
      password: 'كلمة المرور',
      forgotPassword: 'نسيت كلمة المرور؟',
      continueWith: 'أو تابع باستخدام',
      noAccount: 'ليس لديك حساب؟',
      haveAccount: 'لديك حساب بالفعل؟',
      signUp: 'إنشاء حساب',
      signIn: 'تسجيل الدخول',
      google: 'جوجل',
      linkedin: 'لينكد إن',
      facebook: 'فيسبوك',
      twitter: 'تويتر',
      loginSuccess: 'تم تسجيل الدخول بنجاح!',
      invalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
      fillAllFields: 'يرجى ملء جميع الحقول'
    }
  };

  const t = translations[language];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(t.fillAllFields);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login/email', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (data.success && data.user) {
        onLogin(data.user, data.token);
      } else {
        setError(data.error || t.invalidCredentials);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error during login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      const response = await fetch(`/api/auth/login/${provider.toLowerCase()}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      const data = await response.json();
      
      if (data.success && data.user) {
        onLogin(data.user, data.token);
      } else {
        setError(data.error || 'Social login failed');
      }
    } catch (error) {
      console.error('Social login error:', error);
      setError('Network error during social login');
    }
  };

  const socialProviders = [
    { 
      name: 'Google', 
      icon: () => (
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      ),
      color: 'bg-white hover:bg-gray-50 border border-gray-300', 
      label: t.google 
    },
    { 
      name: 'LinkedIn', 
      icon: () => (
        <svg className="w-5 h-5" fill="#0077B5" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      color: 'bg-white hover:bg-gray-50 border border-gray-300', 
      label: t.linkedin 
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      {/* Language Switcher - Top Right */}
      <div className="absolute top-4 right-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <Globe className="w-4 h-4" />
          <span className="font-medium">{language === 'en' ? 'العربية' : 'English'}</span>
        </Button>
      </div>

      <div className="w-full max-w-md">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img 
              src="/logoapp-png.png" 
              alt="JobMind Logo" 
              className="w-16 h-16 object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.welcome}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Login Form */}
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-bold">
              {isRegisterMode ? t.register : t.login}
            </CardTitle>
            <CardDescription className="text-gray-600">
              {isRegisterMode ? t.noAccount : t.haveAccount}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  {t.email}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.email}
                    className="pl-10 h-12 text-base"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  {t.password}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.password}
                    className="pl-10 pr-10 h-12 text-base"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              {!isRegisterMode && (
                <div className="text-right">
                  <Button variant="link" className="text-sm text-blue-600 hover:text-blue-700 p-0">
                    {t.forgotPassword}
                  </Button>
                </div>
              )}

              {/* Submit Button - Larger and More Prominent */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Loading...</span>
                  </div>
                ) : (
                  isRegisterMode ? t.register : t.login
                )}
              </Button>
            </form>

            {/* Social Login - Improved Sizing */}
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">{t.continueWith}</span>
                </div>
              </div>

              {/* Social Login Buttons - Larger and Better Spaced */}
              <div className="grid grid-cols-2 gap-3">
                {socialProviders.map((provider) => {
                  const IconComponent = provider.icon;
                  return (
                    <Button
                      key={provider.name}
                      variant="outline"
                      onClick={() => handleSocialLogin(provider.name)}
                      className={`h-12 flex items-center justify-center space-x-2 ${provider.color}`}
                    >
                      <IconComponent />
                      <span className="text-sm font-medium text-gray-700">{provider.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Toggle Register/Login */}
            <div className="text-center">
              <span className="text-gray-600 text-sm">
                {isRegisterMode ? t.haveAccount : t.noAccount}
              </span>
              <Button
                variant="link"
                onClick={() => setIsRegisterMode(!isRegisterMode)}
                className="text-blue-600 hover:text-blue-700 font-semibold ml-1 p-0"
              >
                {isRegisterMode ? t.signIn : t.signUp}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;

