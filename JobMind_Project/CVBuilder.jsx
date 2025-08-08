import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileEdit, 
  Eye, 
  Download, 
  Star, 
  Briefcase, 
  GraduationCap,
  User,
  Palette,
  Layout,
  Zap
} from 'lucide-react';

const CVBuilder = ({ language }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [templates, setTemplates] = useState({});
  const [loading, setLoading] = useState(true);

  const translations = {
    en: {
      title: 'CV Builder',
      subtitle: 'Create professional CVs with ready-made templates',
      chooseTemplate: 'Choose a Template',
      preview: 'Preview',
      customize: 'Customize',
      download: 'Download',
      useTemplate: 'Use This Template',
      professional: 'Professional',
      creative: 'Creative',
      modern: 'Modern',
      classic: 'Classic',
      minimalist: 'Minimalist',
      executive: 'Executive',
      recommended: 'Recommended',
      popular: 'Popular',
      new: 'New',
      features: 'Template Features',
      atsOptimized: 'ATS Optimized',
      customizable: 'Fully Customizable',
      multiLanguage: 'Multi-language Support',
      professionalDesign: 'Professional Design',
      easyToEdit: 'Easy to Edit',
      mobileReady: 'Mobile Ready'
    },
    ar: {
      title: 'منشئ السيرة الذاتية',
      subtitle: 'أنشئ سيرة ذاتية مهنية باستخدام قوالب جاهزة',
      chooseTemplate: 'اختر قالباً',
      preview: 'معاينة',
      customize: 'تخصيص',
      download: 'تحميل',
      useTemplate: 'استخدم هذا القالب',
      professional: 'مهني',
      creative: 'إبداعي',
      modern: 'عصري',
      classic: 'كلاسيكي',
      minimalist: 'بسيط',
      executive: 'تنفيذي',
      recommended: 'موصى به',
      popular: 'شائع',
      new: 'جديد',
      features: 'ميزات القالب',
      atsOptimized: 'محسن لأنظمة ATS',
      customizable: 'قابل للتخصيص بالكامل',
      multiLanguage: 'دعم متعدد اللغات',
      professionalDesign: 'تصميم مهني',
      easyToEdit: 'سهل التعديل',
      mobileReady: 'جاهز للهواتف المحمولة'
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await fetch('/api/cv-builder/templates', {
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Convert backend templates to frontend format
        const formattedTemplates = Object.entries(data.templates).map(([id, template]) => ({
          id: id,
          name: template.name,
          category: template.name,
          image: `/api/cv-builder/template-preview/${id}`,
          rating: 4.8,
          downloads: Math.floor(Math.random() * 1000) + 500,
          tags: template.features.slice(0, 2),
          color: getColorForTemplate(id),
          description: template.description,
          features: template.features
        }));
        
        setTemplates(formattedTemplates);
      }
    } catch (error) {
      console.error('Failed to fetch templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const getColorForTemplate = (templateId) => {
    const colors = {
      'professional': 'bg-blue-500',
      'creative': 'bg-purple-500',
      'modern': 'bg-green-500',
      'classic': 'bg-gray-500',
      'minimalist': 'bg-indigo-500',
      'executive': 'bg-red-500'
    };
    return colors[templateId] || 'bg-blue-500';
  };

  const t = translations[language];

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setShowPreview(true);
  };

  const handleUseTemplate = (template) => {
    setSelectedTemplate(template);
    setShowForm(true);
    setShowPreview(false);
  };

  const handleBackToTemplates = () => {
    setShowForm(false);
    setShowPreview(false);
    setSelectedTemplate(null);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading templates...</p>
        </div>
      </div>
    );
  }

  if (showForm && selectedTemplate) {
    // Import and render CVBuilderForm component
    const CVBuilderForm = React.lazy(() => import('./CVBuilderForm'));
    return (
      <React.Suspense fallback={<div>Loading form...</div>}>
        <CVBuilderForm 
          template={selectedTemplate} 
          onBack={handleBackToTemplates}
          language={language}
        />
      </React.Suspense>
    );
  }

  if (showPreview && selectedTemplate) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => setShowPreview(false)}
            className="mb-4"
          >
            ← Back to Templates
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Template Preview */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="w-5 h-5" />
                  <span>{t.preview}: {selectedTemplate.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-8 min-h-96 flex items-center justify-center">
                  <div className="text-center">
                    <FileEdit className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Template Preview</p>
                    <p className="text-sm text-gray-500 mt-2">{selectedTemplate.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Template Details */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{selectedTemplate.name}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{selectedTemplate.rating}</span>
                  </div>
                </CardTitle>
                <CardDescription>{selectedTemplate.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className={selectedTemplate.color.replace('bg-', 'bg-').replace('500', '100')}>
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div>
                  <h4 className="font-semibold mb-3">{t.features}</h4>
                  <ul className="space-y-2">
                    {selectedTemplate.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 space-y-3">
                  <Button 
                    onClick={() => handleUseTemplate(selectedTemplate)}
                    className={`w-full h-12 ${selectedTemplate.color} hover:opacity-90 text-white font-semibold`}
                  >
                    <FileEdit className="w-4 h-4 mr-2" />
                    {t.useTemplate}
                  </Button>
                  <Button variant="outline" className="w-full h-12">
                    <Download className="w-4 h-4 mr-2" />
                    {t.download} Sample
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mb-4">
          <FileEdit className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600">{t.subtitle}</p>
      </div>

      {/* Templates Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.chooseTemplate}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <Card 
              key={template.id}
              className="group hover:shadow-lg transition-all duration-200 cursor-pointer"
              onClick={() => handleTemplateSelect(template)}
            >
              <CardContent className="p-0">
                {/* Template Image */}
                <div className="relative">
                  <div className="bg-gray-100 h-64 rounded-t-lg flex items-center justify-center">
                    <div className="text-center">
                      <Layout className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">{template.name} Template</p>
                    </div>
                  </div>
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-t-lg flex items-center justify-center">
                    <div className="text-center">
                      <Eye className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white font-medium">{t.preview}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                    {template.tags.slice(0, 2).map((tag, index) => (
                      <Badge key={index} className="text-xs bg-white text-gray-800">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{template.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{template.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {template.downloads.toLocaleString()} downloads
                    </span>
                    <Button 
                      size="sm" 
                      className={`${template.color} hover:opacity-90 text-white`}
                    >
                      {t.preview}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Our CV Builder?</h3>
            <p className="text-gray-600">Professional templates designed to help you land your dream job</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 rounded-lg mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{t.atsOptimized}</h4>
              <p className="text-sm text-gray-600">All templates are optimized for Applicant Tracking Systems</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500 rounded-lg mb-4">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{t.customizable}</h4>
              <p className="text-sm text-gray-600">Customize colors, fonts, and layouts to match your style</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500 rounded-lg mb-4">
                <Download className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Multiple Formats</h4>
              <p className="text-sm text-gray-600">Download in PDF, Word, or other popular formats</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CVBuilder;

