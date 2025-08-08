import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Minus, 
  Save, 
  Download, 
  Eye, 
  ArrowLeft,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Globe,
  FileText
} from 'lucide-react';

const CVBuilderForm = ({ template, onBack, language }) => {
  const [cvData, setCvData] = useState({
    template_id: template.id,
    personal_info: {
      full_name: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [
      {
        position: '',
        company: '',
        start_date: '',
        end_date: '',
        description: ''
      }
    ],
    education: [
      {
        degree: '',
        institution: '',
        year: '',
        gpa: ''
      }
    ],
    skills: [],
    languages: [
      {
        language: '',
        proficiency: 'Intermediate'
      }
    ],
    certifications: [
      {
        name: '',
        issuer: '',
        date: ''
      }
    ]
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [skillsInput, setSkillsInput] = useState('');

  const translations = {
    en: {
      title: 'Create Your CV',
      personalInfo: 'Personal Information',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location',
      linkedin: 'LinkedIn Profile',
      website: 'Personal Website',
      professionalSummary: 'Professional Summary',
      summaryPlaceholder: 'Write a brief summary of your professional background and career objectives...',
      workExperience: 'Work Experience',
      jobTitle: 'Job Title',
      companyName: 'Company Name',
      startDate: 'Start Date',
      endDate: 'End Date (or Present)',
      jobDescription: 'Job Description',
      education: 'Education',
      degree: 'Degree',
      institution: 'Institution',
      graduationYear: 'Graduation Year',
      gpa: 'GPA (optional)',
      skills: 'Skills',
      skillsPlaceholder: 'JavaScript, Python, Project Management, etc.',
      languages: 'Languages',
      language: 'Language',
      proficiency: 'Proficiency',
      certifications: 'Certifications',
      certificationName: 'Certification Name',
      issuingOrg: 'Issuing Organization',
      dateObtained: 'Date Obtained',
      addEntry: 'Add Entry',
      removeEntry: 'Remove Entry',
      saveCV: 'Save CV',
      generatePDF: 'Generate PDF',
      preview: 'Preview',
      backToTemplates: 'Back to Templates',
      generating: 'Generating...',
      required: 'Required'
    },
    ar: {
      title: 'أنشئ سيرتك الذاتية',
      personalInfo: 'المعلومات الشخصية',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      location: 'الموقع',
      linkedin: 'ملف LinkedIn الشخصي',
      website: 'الموقع الشخصي',
      professionalSummary: 'الملخص المهني',
      summaryPlaceholder: 'اكتب ملخصاً موجزاً عن خلفيتك المهنية وأهدافك المهنية...',
      workExperience: 'الخبرة العملية',
      jobTitle: 'المسمى الوظيفي',
      companyName: 'اسم الشركة',
      startDate: 'تاريخ البداية',
      endDate: 'تاريخ النهاية (أو حالياً)',
      jobDescription: 'وصف الوظيفة',
      education: 'التعليم',
      degree: 'الدرجة العلمية',
      institution: 'المؤسسة التعليمية',
      graduationYear: 'سنة التخرج',
      gpa: 'المعدل التراكمي (اختياري)',
      skills: 'المهارات',
      skillsPlaceholder: 'JavaScript، Python، إدارة المشاريع، إلخ.',
      languages: 'اللغات',
      language: 'اللغة',
      proficiency: 'مستوى الإتقان',
      certifications: 'الشهادات',
      certificationName: 'اسم الشهادة',
      issuingOrg: 'المنظمة المصدرة',
      dateObtained: 'تاريخ الحصول عليها',
      addEntry: 'إضافة مدخل',
      removeEntry: 'حذف مدخل',
      saveCV: 'حفظ السيرة الذاتية',
      generatePDF: 'إنشاء PDF',
      preview: 'معاينة',
      backToTemplates: 'العودة للقوالب',
      generating: 'جاري الإنشاء...',
      required: 'مطلوب'
    }
  };

  const t = translations[language];

  const proficiencyLevels = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];

  const handlePersonalInfoChange = (field, value) => {
    setCvData(prev => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [field]: value
      }
    }));
  };

  const handleArrayFieldChange = (section, index, field, value) => {
    setCvData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addArrayEntry = (section, defaultEntry) => {
    setCvData(prev => ({
      ...prev,
      [section]: [...prev[section], defaultEntry]
    }));
  };

  const removeArrayEntry = (section, index) => {
    setCvData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleSkillsChange = (value) => {
    setSkillsInput(value);
    const skillsArray = value.split(',').map(skill => skill.trim()).filter(skill => skill);
    setCvData(prev => ({
      ...prev,
      skills: skillsArray
    }));
  };

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    
    try {
      const response = await fetch('/api/cv-builder/generate-cv', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cvData),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `${cvData.personal_info.full_name || 'CV'}_${new Date().toISOString().split('T')[0]}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveCV = async () => {
    try {
      const response = await fetch('/api/cv-builder/save-cv-data', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cvData),
      });

      const data = await response.json();
      
      if (data.success) {
        alert('CV saved successfully!');
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error saving CV:', error);
      alert('Failed to save CV. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.backToTemplates}
        </Button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
            <p className="text-gray-600">Using {template.name} template</p>
          </div>
          
          <div className="flex space-x-3">
            <Button variant="outline" onClick={handleSaveCV}>
              <Save className="w-4 h-4 mr-2" />
              {t.saveCV}
            </Button>
            <Button 
              onClick={handleGeneratePDF}
              disabled={isGenerating || !cvData.personal_info.full_name || !cvData.personal_info.email}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Download className="w-4 h-4 mr-2" />
              {isGenerating ? t.generating : t.generatePDF}
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5 text-blue-600" />
              <span>{t.personalInfo}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.fullName} <span className="text-red-500">*</span>
                </label>
                <Input
                  value={cvData.personal_info.full_name}
                  onChange={(e) => handlePersonalInfoChange('full_name', e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.email} <span className="text-red-500">*</span>
                </label>
                <Input
                  type="email"
                  value={cvData.personal_info.email}
                  onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                  placeholder="john.doe@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.phone}</label>
                <Input
                  type="tel"
                  value={cvData.personal_info.phone}
                  onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.location}</label>
                <Input
                  value={cvData.personal_info.location}
                  onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                  placeholder="New York, NY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.linkedin}</label>
                <Input
                  type="url"
                  value={cvData.personal_info.linkedin}
                  onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/johndoe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.website}</label>
                <Input
                  type="url"
                  value={cvData.personal_info.website}
                  onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
                  placeholder="https://johndoe.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-green-600" />
              <span>{t.professionalSummary}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={cvData.summary}
              onChange={(e) => setCvData(prev => ({ ...prev, summary: e.target.value }))}
              placeholder={t.summaryPlaceholder}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Work Experience */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-purple-600" />
                <span>{t.workExperience}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addArrayEntry('experience', {
                  position: '',
                  company: '',
                  start_date: '',
                  end_date: '',
                  description: ''
                })}
              >
                <Plus className="w-4 h-4 mr-2" />
                {t.addEntry}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {cvData.experience.map((exp, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Experience {index + 1}</h4>
                  {cvData.experience.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayEntry('experience', index)}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.jobTitle}</label>
                    <Input
                      value={exp.position}
                      onChange={(e) => handleArrayFieldChange('experience', index, 'position', e.target.value)}
                      placeholder="Software Engineer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.companyName}</label>
                    <Input
                      value={exp.company}
                      onChange={(e) => handleArrayFieldChange('experience', index, 'company', e.target.value)}
                      placeholder="Tech Corp"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.startDate}</label>
                    <Input
                      value={exp.start_date}
                      onChange={(e) => handleArrayFieldChange('experience', index, 'start_date', e.target.value)}
                      placeholder="2020"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.endDate}</label>
                    <Input
                      value={exp.end_date}
                      onChange={(e) => handleArrayFieldChange('experience', index, 'end_date', e.target.value)}
                      placeholder="Present"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">{t.jobDescription}</label>
                  <Textarea
                    value={exp.description}
                    onChange={(e) => handleArrayFieldChange('experience', index, 'description', e.target.value)}
                    placeholder="Describe your responsibilities and achievements..."
                    rows={3}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Education */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-indigo-600" />
                <span>{t.education}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addArrayEntry('education', {
                  degree: '',
                  institution: '',
                  year: '',
                  gpa: ''
                })}
              >
                <Plus className="w-4 h-4 mr-2" />
                {t.addEntry}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {cvData.education.map((edu, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Education {index + 1}</h4>
                  {cvData.education.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayEntry('education', index)}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.degree}</label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => handleArrayFieldChange('education', index, 'degree', e.target.value)}
                      placeholder="Bachelor of Science in Computer Science"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.institution}</label>
                    <Input
                      value={edu.institution}
                      onChange={(e) => handleArrayFieldChange('education', index, 'institution', e.target.value)}
                      placeholder="University of Technology"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.graduationYear}</label>
                    <Input
                      value={edu.year}
                      onChange={(e) => handleArrayFieldChange('education', index, 'year', e.target.value)}
                      placeholder="2018"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.gpa}</label>
                    <Input
                      value={edu.gpa}
                      onChange={(e) => handleArrayFieldChange('education', index, 'gpa', e.target.value)}
                      placeholder="3.8/4.0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-orange-600" />
              <span>{t.skills}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <label className="block text-sm font-medium mb-2">{t.skills}</label>
            <Textarea
              value={skillsInput}
              onChange={(e) => handleSkillsChange(e.target.value)}
              placeholder={t.skillsPlaceholder}
              rows={3}
            />
            {cvData.skills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {cvData.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Languages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-teal-600" />
                <span>{t.languages}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addArrayEntry('languages', {
                  language: '',
                  proficiency: 'Intermediate'
                })}
              >
                <Plus className="w-4 h-4 mr-2" />
                {t.addEntry}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cvData.languages.map((lang, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="flex-1">
                  <Input
                    value={lang.language}
                    onChange={(e) => handleArrayFieldChange('languages', index, 'language', e.target.value)}
                    placeholder="English"
                  />
                </div>
                <div className="flex-1">
                  <select
                    value={lang.proficiency}
                    onChange={(e) => handleArrayFieldChange('languages', index, 'proficiency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {proficiencyLevels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                {cvData.languages.length > 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeArrayEntry('languages', index)}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-yellow-600" />
                <span>{t.certifications}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addArrayEntry('certifications', {
                  name: '',
                  issuer: '',
                  date: ''
                })}
              >
                <Plus className="w-4 h-4 mr-2" />
                {t.addEntry}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {cvData.certifications.map((cert, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Certification {index + 1}</h4>
                  {cvData.certifications.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeArrayEntry('certifications', index)}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.certificationName}</label>
                    <Input
                      value={cert.name}
                      onChange={(e) => handleArrayFieldChange('certifications', index, 'name', e.target.value)}
                      placeholder="AWS Certified Developer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.issuingOrg}</label>
                    <Input
                      value={cert.issuer}
                      onChange={(e) => handleArrayFieldChange('certifications', index, 'issuer', e.target.value)}
                      placeholder="Amazon Web Services"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.dateObtained}</label>
                    <Input
                      value={cert.date}
                      onChange={(e) => handleArrayFieldChange('certifications', index, 'date', e.target.value)}
                      placeholder="2021"
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CVBuilderForm;

