import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  MessageSquare, 
  Star, 
  TrendingUp, 
  Briefcase, 
  Clock,
  ArrowRight,
  Target,
  Award,
  Users
} from 'lucide-react';

const Dashboard = ({ user, language }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    jobsApplied: 12,
    reviewsCompleted: 25,
    cvScore: 7.9,
    profileViews: 156
  });

  const translations = {
    en: {
      welcome: 'Hello',
      dashboard: 'Dashboard',
      jobsApplied: 'Jobs applied',
      reviewsCompleted: 'Reviews completed',
      cvScore: 'CV Score',
      profileViews: 'Profile views',
      cvScanner: 'CV Scanner',
      cvScannerDesc: 'Upload and analyze your CV with AI',
      chatCV: 'ChatCV',
      chatCVDesc: 'AI assistant for CV creation and improvement',
      reviewMe: 'Review Me',
      reviewMeDesc: 'Get professional CV review and feedback',
      featuredJobs: 'Featured Jobs',
      viewAll: 'View All',
      match: 'Match',
      recentActivity: 'Recent Activity',
      quickActions: 'Quick Actions',
      getStarted: 'Get Started',
      continueReview: 'Continue Review',
      buildCV: 'Build New CV',
      findJobs: 'Find Jobs'
    },
    ar: {
      welcome: 'مرحباً',
      dashboard: 'الرئيسية',
      jobsApplied: 'الوظائف المتقدم لها',
      reviewsCompleted: 'المراجعات المكتملة',
      cvScore: 'نقاط السيرة الذاتية',
      profileViews: 'مشاهدات الملف الشخصي',
      cvScanner: 'ماسح السيرة الذاتية',
      cvScannerDesc: 'ارفع وحلل سيرتك الذاتية بالذكاء الاصطناعي',
      chatCV: 'مساعد السيرة الذاتية',
      chatCVDesc: 'مساعد ذكي لإنشاء وتحسين السيرة الذاتية',
      reviewMe: 'مراجعة السيرة',
      reviewMeDesc: 'احصل على مراجعة مهنية وتغذية راجعة',
      featuredJobs: 'الوظائف المميزة',
      viewAll: 'عرض الكل',
      match: 'تطابق',
      recentActivity: 'النشاط الأخير',
      quickActions: 'إجراءات سريعة',
      getStarted: 'ابدأ الآن',
      continueReview: 'متابعة المراجعة',
      buildCV: 'إنشاء سيرة ذاتية جديدة',
      findJobs: 'البحث عن وظائف'
    }
  };

  const t = translations[language];

  const mainFeatures = [
    {
      id: 'cv-scanner',
      title: t.cvScanner,
      description: t.cvScannerDesc,
      icon: FileText,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      path: '/cv-scanner'
    },
    {
      id: 'chat-cv',
      title: t.chatCV,
      description: t.chatCVDesc,
      icon: MessageSquare,
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
      path: '/chat-cv'
    },
    {
      id: 'review-me',
      title: t.reviewMe,
      description: t.reviewMeDesc,
      icon: Star,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      path: '/review-me'
    }
  ];

  const featuredJobs = [
    {
      id: 1,
      title: 'Marketing Specialist',
      company: 'Cperyil',
      location: 'San Francisco, CA',
      match: 91,
      type: 'Full-time',
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      company: 'Altbhb',
      location: 'London, UK',
      match: 88,
      type: 'Remote',
      posted: '1 week ago'
    },
    {
      id: 3,
      title: 'Software Engineer',
      company: 'TechCorp',
      location: 'New York, NY',
      match: 85,
      type: 'Full-time',
      posted: '3 days ago'
    }
  ];

  const quickActions = [
    { label: t.getStarted, action: () => navigate('/cv-scanner'), color: 'bg-blue-600 hover:bg-blue-700' },
    { label: t.continueReview, action: () => navigate('/review-me'), color: 'bg-green-600 hover:bg-green-700' },
    { label: t.buildCV, action: () => navigate('/cv-builder'), color: 'bg-purple-600 hover:bg-purple-700' },
    { label: t.findJobs, action: () => navigate('/payment'), color: 'bg-orange-600 hover:bg-orange-700' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header - Improved Spacing */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.welcome}, {user?.name || 'Ahmad'}!
          </h1>
          <p className="text-gray-600">
            Welcome back to your career dashboard. Let's continue building your professional future.
          </p>
        </div>

        {/* Stats Cards - Better Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{t.jobsApplied}</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.jobsApplied}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4">
                <Progress value={60} className="h-2" />
                <p className="text-xs text-gray-500 mt-2">+12% from last month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{t.reviewsCompleted}</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.reviewsCompleted}%</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4">
                <Progress value={25} className="h-2" />
                <p className="text-xs text-gray-500 mt-2">Keep improving!</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{t.cvScore}</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.cvScore}/10</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4">
                <Progress value={79} className="h-2" />
                <p className="text-xs text-gray-500 mt-2">Excellent score!</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{t.profileViews}</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.profileViews}</p>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4">
                <Progress value={85} className="h-2" />
                <p className="text-xs text-gray-500 mt-2">+23% this week</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Features - Larger Buttons with Better Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {mainFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={feature.id}
                className="bg-white shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer group"
                onClick={() => navigate(feature.path)}
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                  <Button 
                    className={`w-full h-12 ${feature.color} ${feature.hoverColor} text-white font-semibold`}
                  >
                    {t.getStarted}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  {feature.id === 'review-me' && (
                    <Button 
                      onClick={() => navigate('/pricing')}
                      variant="outline"
                      className="w-full h-10 mt-2 border-orange-500 text-orange-600 hover:bg-orange-50"
                    >
                      Upgrade for Full Access
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Featured Jobs and Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Jobs */}
          <div className="lg:col-span-2">
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold">{t.featuredJobs}</CardTitle>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                    {t.viewAll}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {featuredJobs.map((job) => (
                  <div key={job.id} className="p-4 border border-gray-100 rounded-lg hover:border-gray-200 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{job.title}</h4>
                        <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {job.match}% {t.match}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{job.type}</span>
                        <span>•</span>
                        <span>{job.posted}</span>
                      </div>
                      <Button size="sm" variant="outline">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl font-bold">{t.quickActions}</CardTitle>
                <CardDescription>
                  Quick shortcuts to boost your career
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    onClick={action.action}
                    className={`w-full h-12 ${action.color} text-white font-medium justify-start`}
                  >
                    {action.label}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

