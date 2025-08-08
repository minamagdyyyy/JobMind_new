import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  Camera, 
  Image, 
  Cloud, 
  CheckCircle, 
  AlertCircle,
  Loader2
} from 'lucide-react';

const CVScanner = ({ language }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const translations = {
    en: {
      title: 'CV Scanner',
      subtitle: 'Upload your CV for AI-powered analysis',
      dragDrop: 'Drag & drop your CV here',
      or: 'or',
      uploadFile: 'Upload File',
      supported: 'Supported: PDF, DOC, DOCX, TXT',
      uploadOptions: 'Upload Options',
      gallery: 'Gallery',
      camera: 'Camera',
      cloud: 'Cloud',
      scanning: 'Scanning your CV...',
      analysisComplete: 'Analysis Complete!',
      scanAnother: 'Scan Another CV',
      downloadReport: 'Download Report',
      fileUploaded: 'File uploaded successfully',
      scanningProgress: 'Analyzing document structure and content...'
    },
    ar: {
      title: 'ماسح السيرة الذاتية',
      subtitle: 'ارفع سيرتك الذاتية للتحليل بالذكاء الاصطناعي',
      dragDrop: 'اسحب وأفلت سيرتك الذاتية هنا',
      or: 'أو',
      uploadFile: 'رفع ملف',
      supported: 'المدعوم: PDF, DOC, DOCX, TXT',
      uploadOptions: 'خيارات الرفع',
      gallery: 'المعرض',
      camera: 'الكاميرا',
      cloud: 'السحابة',
      scanning: 'جاري مسح سيرتك الذاتية...',
      analysisComplete: 'اكتمل التحليل!',
      scanAnother: 'مسح سيرة ذاتية أخرى',
      downloadReport: 'تحميل التقرير',
      fileUploaded: 'تم رفع الملف بنجاح',
      scanningProgress: 'جاري تحليل هيكل ومحتوى المستند...'
    }
  };

  const t = translations[language];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setUploadedFile(file);
    startScanning();
  };

  const startScanning = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanResult({
            score: 8.5,
            strengths: ['Professional format', 'Clear contact information', 'Relevant experience'],
            improvements: ['Add more quantifiable achievements', 'Include technical skills section'],
            suggestions: ['Use action verbs', 'Optimize for ATS systems']
          });
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const uploadOptions = [
    { id: 'gallery', icon: Image, label: t.gallery, color: 'bg-blue-500' },
    { id: 'camera', icon: Camera, label: t.camera, color: 'bg-pink-500' },
    { id: 'cloud', icon: Cloud, label: t.cloud, color: 'bg-purple-500' }
  ];

  if (scanResult) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.analysisComplete}</h1>
          <p className="text-gray-600">Your CV has been analyzed successfully</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-center">CV Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{scanResult.score}/10</div>
              <p className="text-gray-600">Overall Score</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-green-600 mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {scanResult.strengths.map((strength, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-orange-600 mb-3 flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  Areas for Improvement
                </h3>
                <ul className="space-y-2">
                  {scanResult.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => {
              setUploadedFile(null);
              setScanResult(null);
              setScanProgress(0);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
          >
            {t.scanAnother}
          </Button>
          <Button 
            variant="outline"
            className="px-8 py-3"
          >
            {t.downloadReport}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      {/* Upload Area */}
      <Card className="mb-8">
        <CardContent className="p-8">
          {!isScanning ? (
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t.dragDrop}</h3>
              <p className="text-gray-600 mb-6">{t.or}</p>
              
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileInput}
              />
              <label htmlFor="file-upload">
                <Button 
                  as="span"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg cursor-pointer"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  {t.uploadFile}
                </Button>
              </label>
              
              <p className="text-sm text-gray-500 mt-4">{t.supported}</p>
            </div>
          ) : (
            <div className="text-center py-12">
              <Loader2 className="w-16 h-16 text-blue-600 mx-auto mb-6 animate-spin" />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.scanning}</h3>
              <div className="max-w-md mx-auto mb-4">
                <Progress value={scanProgress} className="h-3" />
              </div>
              <p className="text-gray-600">{t.scanningProgress}</p>
              <p className="text-sm text-gray-500 mt-2">{scanProgress}% complete</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upload Options - Larger Buttons */}
      {!isScanning && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">{t.uploadOptions}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {uploadOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Button
                  key={option.id}
                  variant="outline"
                  className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-gray-50"
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  <div className={`p-2 ${option.color} rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-medium">{option.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {/* Success Message */}
      {uploadedFile && !isScanning && (
        <Alert className="mt-6">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            {t.fileUploaded}: {uploadedFile.name}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default CVScanner;

