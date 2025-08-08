import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Star, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  Download, 
  FileText,
  Target,
  Award,
  Lightbulb
} from 'lucide-react';

const ReviewMe = ({ language }) => {
  const [reviewData, setReviewData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const translations = {
    en: {
      title: 'Review Me',
      subtitle: 'AI-powered CV review with detailed analysis',
      overallScore: 'Overall Score',
      outOf: 'out of',
      strengths: 'Strengths',
      improvements: 'Areas for Improvement',
      formatting: 'Formatting Suggestions',
      downloadImproved: 'Download Improved CV',
      getDetailedReport: 'Get Detailed Report',
      loading: 'Analyzing your CV...',
      excellent: 'Excellent',
      good: 'Good',
      needsWork: 'Needs Work'
    },
    ar: {
      title: 'مراجعة السيرة',
      subtitle: 'مراجعة السيرة الذاتية بالذكاء الاصطناعي مع تحليل مفصل',
      overallScore: 'النقاط الإجمالية',
      outOf: 'من',
      strengths: 'نقاط القوة',
      improvements: 'مجالات التحسين',
      formatting: 'اقتراحات التنسيق',
      downloadImproved: 'تحميل السيرة المحسنة',
      getDetailedReport: 'الحصول على تقرير مفصل',
      loading: 'جاري تحليل سيرتك الذاتية...',
      excellent: 'ممتاز',
      good: 'جيد',
      needsWork: 'يحتاج تحسين'
    }
  };

  const t = translations[language];

  useEffect(() => {
    // Simulate loading and analysis
    const timer = setTimeout(() => {
      setReviewData({
        overallScore: 7.9,
        maxScore: 10,
        strengths: [
          'Relevant experience highlighted',
          'Clear and concise language',
          'Professional contact information',
          'Consistent formatting throughout',
          'Strong action verbs used'
        ],
        improvements: [
          'Expand on technical skills',
          'Elaborate on leadership roles',
          'Add quantifiable achievements',
          'Include more recent certifications',
          'Optimize keywords for ATS'
        ],
        formatting: [
          'Use consistent bullet points',
          'Add professional summary section',
          'Improve section spacing',
          'Consider using a modern template',
          'Ensure proper margins and alignment'
        ],
        categories: {
          content: { score: 8.2, label: 'Content Quality' },
          format: { score: 7.5, label: 'Formatting' },
          keywords: { score: 7.8, label: 'Keywords & ATS' },
          structure: { score: 8.0, label: 'Structure' }
        }
      });
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score) => {
    if (score >= 8) return t.excellent;
    if (score >= 6) return t.good;
    return t.needsWork;
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mb-6 animate-pulse">
            <Star className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.loading}</h1>
          <div className="max-w-md mx-auto">
            <Progress value={65} className="h-3 mb-4" />
            <p className="text-gray-600">Please wait while we analyze your CV...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mb-4">
          <Star className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      {/* Overall Score */}
      <Card className="mb-8">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.overallScore}</h2>
          <div className="relative inline-flex items-center justify-center w-32 h-32 mb-6">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-200"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-blue-600"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={`${reviewData.overallScore * 10}, 100`}
                strokeLinecap="round"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">{reviewData.overallScore}</div>
                <div className="text-sm text-gray-600">{t.outOf} {reviewData.maxScore}</div>
              </div>
            </div>
          </div>
          <Badge 
            variant="secondary" 
            className={`text-lg px-4 py-2 ${getScoreColor(reviewData.overallScore)}`}
          >
            {getScoreLabel(reviewData.overallScore)}
          </Badge>
        </CardContent>
      </Card>

      {/* Category Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Object.entries(reviewData.categories).map(([key, category]) => (
          <Card key={key} className="text-center">
            <CardContent className="p-6">
              <h3 className="font-semibold text-gray-900 mb-3">{category.label}</h3>
              <div className={`text-2xl font-bold mb-2 ${getScoreColor(category.score)}`}>
                {category.score}/10
              </div>
              <Progress value={category.score * 10} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Strengths */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span>{t.strengths}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {reviewData.strengths.map((strength, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Areas for Improvement */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-orange-600">
              <AlertCircle className="w-5 h-5" />
              <span>{t.improvements}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {reviewData.improvements.map((improvement, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{improvement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Formatting Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-blue-600">
              <Lightbulb className="w-5 h-5" />
              <span>{t.formatting}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {reviewData.formatting.map((suggestion, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{suggestion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons - Larger and More Prominent */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold"
        >
          <Download className="w-5 h-5 mr-2" />
          {t.downloadImproved}
        </Button>
        <Button 
          variant="outline"
          className="px-8 py-4 text-lg font-semibold border-2 hover:bg-gray-50"
        >
          <FileText className="w-5 h-5 mr-2" />
          {t.getDetailedReport}
        </Button>
      </div>
    </div>
  );
};

export default ReviewMe;

