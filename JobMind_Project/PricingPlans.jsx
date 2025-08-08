import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Check, 
  X, 
  Star, 
  Crown, 
  Zap,
  CreditCard,
  Shield,
  Headphones
} from 'lucide-react';

const PricingPlans = ({ language }) => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const translations = {
    en: {
      title: 'Choose Your Plan',
      subtitle: 'Select the perfect plan to boost your career',
      monthly: 'Monthly',
      yearly: 'Yearly',
      save25: 'Save 25%',
      free: 'Free',
      monthly_plan: 'Monthly',
      yearly_plan: 'Yearly',
      month: '/month',
      year: '/year',
      getStarted: 'Get Started',
      upgrade: 'Upgrade Now',
      currentPlan: 'Current Plan',
      mostPopular: 'Most Popular',
      features: 'Features',
      cvScanner: 'CV Scanner',
      chatCVLimited: 'ChatCV (Limited)',
      chatCVUnlimited: 'ChatCV (Unlimited)',
      reviewMe: 'Review Me',
      jobSuggestions: 'Job Suggestions from LinkedIn',
      prioritySupport: 'Priority Support',
      allTools: 'All Tools',
      discount: '25% Discount',
      unlimited: 'Unlimited',
      limited: 'Limited',
      included: 'Included',
      notIncluded: 'Not Included'
    },
    ar: {
      title: 'اختر خطتك',
      subtitle: 'اختر الخطة المثالية لتعزيز مسيرتك المهنية',
      monthly: 'شهرياً',
      yearly: 'سنوياً',
      save25: 'وفر 25%',
      free: 'مجاني',
      monthly_plan: 'شهرية',
      yearly_plan: 'سنوية',
      month: '/شهر',
      year: '/سنة',
      getStarted: 'ابدأ الآن',
      upgrade: 'ترقية الآن',
      currentPlan: 'الخطة الحالية',
      mostPopular: 'الأكثر شعبية',
      features: 'الميزات',
      cvScanner: 'ماسح السيرة الذاتية',
      chatCVLimited: 'مساعد السيرة الذاتية (محدود)',
      chatCVUnlimited: 'مساعد السيرة الذاتية (غير محدود)',
      reviewMe: 'مراجعة السيرة',
      jobSuggestions: 'اقتراحات الوظائف من لينكد إن',
      prioritySupport: 'دعم أولوية',
      allTools: 'جميع الأدوات',
      discount: 'خصم 25%',
      unlimited: 'غير محدود',
      limited: 'محدود',
      included: 'مشمول',
      notIncluded: 'غير مشمول'
    }
  };

  const t = translations[language];

  const plans = [
    {
      id: 'free',
      name: t.free,
      icon: Shield,
      color: 'border-gray-200',
      headerColor: 'bg-gray-50',
      buttonColor: 'bg-gray-600 hover:bg-gray-700',
      price: {
        monthly: 0,
        yearly: 0
      },
      features: [
        { name: t.cvScanner, included: true },
        { name: t.chatCVLimited, included: true, note: t.limited },
        { name: t.reviewMe, included: false },
        { name: t.jobSuggestions, included: false },
        { name: t.prioritySupport, included: false }
      ]
    },
    {
      id: 'monthly',
      name: t.monthly_plan,
      icon: Zap,
      color: 'border-blue-500',
      headerColor: 'bg-blue-50',
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      popular: true,
      price: {
        monthly: 99,
        yearly: 99
      },
      features: [
        { name: t.allTools, included: true },
        { name: t.chatCVUnlimited, included: true },
        { name: t.reviewMe, included: true },
        { name: t.jobSuggestions, included: true },
        { name: t.prioritySupport, included: false }
      ]
    },
    {
      id: 'yearly',
      name: t.yearly_plan,
      icon: Crown,
      color: 'border-purple-500',
      headerColor: 'bg-purple-50',
      buttonColor: 'bg-purple-600 hover:bg-purple-700',
      price: {
        monthly: 899,
        yearly: 899
      },
      features: [
        { name: t.allTools, included: true },
        { name: t.chatCVUnlimited, included: true },
        { name: t.reviewMe, included: true },
        { name: t.jobSuggestions, included: true },
        { name: t.prioritySupport, included: true },
        { name: t.discount, included: true, highlight: true }
      ]
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-EG', {
      style: 'currency',
      currency: 'EGP',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600 mb-8">{t.subtitle}</p>
        
        {/* Billing Toggle */}
        <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t.monthly}
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors relative ${
              billingCycle === 'yearly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t.yearly}
            <Badge className="absolute -top-2 -right-2 bg-green-500 text-white text-xs">
              {t.save25}
            </Badge>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const currentPrice = billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly;
          
          return (
            <Card 
              key={plan.id}
              className={`relative ${plan.color} ${plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''} transition-all duration-200 hover:shadow-lg`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-500 text-white px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    {t.mostPopular}
                  </Badge>
                </div>
              )}
              
              <CardHeader className={`${plan.headerColor} rounded-t-lg`}>
                <div className="text-center">
                  <Icon className="w-12 h-12 mx-auto mb-4 text-gray-700" />
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">
                      {currentPrice === 0 ? t.free : formatPrice(currentPrice)}
                    </span>
                    {currentPrice > 0 && (
                      <span className="text-gray-600">
                        {billingCycle === 'monthly' ? t.month : t.year}
                      </span>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${
                        feature.included ? 'text-gray-900' : 'text-gray-500'
                      } ${feature.highlight ? 'font-semibold text-green-600' : ''}`}>
                        {feature.name}
                        {feature.note && (
                          <span className="text-xs text-gray-500 ml-1">({feature.note})</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full h-12 text-base font-semibold ${plan.buttonColor} text-white`}
                  onClick={() => plan.id !== 'free' && window.location.href = '/payment'}
                >
                  {plan.id === 'free' ? t.getStarted : t.upgrade}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Features Comparison Table */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Feature Comparison</CardTitle>
          <CardDescription className="text-center">
            Compare all features across different plans
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-4 font-semibold">Features</th>
                  <th className="text-center py-4 px-4 font-semibold">Free</th>
                  <th className="text-center py-4 px-4 font-semibold">Monthly</th>
                  <th className="text-center py-4 px-4 font-semibold">Yearly</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: t.cvScanner, free: true, monthly: true, yearly: true },
                  { name: t.chatCVLimited, free: true, monthly: false, yearly: false },
                  { name: t.chatCVUnlimited, free: false, monthly: true, yearly: true },
                  { name: t.reviewMe, free: false, monthly: true, yearly: true },
                  { name: t.jobSuggestions, free: false, monthly: true, yearly: true },
                  { name: t.prioritySupport, free: false, monthly: false, yearly: true }
                ].map((feature, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium">{feature.name}</td>
                    <td className="py-4 px-4 text-center">
                      {feature.free ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {feature.monthly ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {feature.yearly ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* FAQ or Additional Info */}
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Need Help Choosing?</h3>
        <p className="text-gray-600 mb-6">
          Our team is here to help you select the perfect plan for your career goals.
        </p>
        <Button variant="outline" className="px-8 py-3">
          <Headphones className="w-4 h-4 mr-2" />
          Contact Support
        </Button>
      </div>
    </div>
  );
};

export default PricingPlans;

