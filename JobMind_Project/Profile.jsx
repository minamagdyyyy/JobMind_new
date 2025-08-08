import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap,
  Edit,
  Save,
  Camera
} from 'lucide-react';

const Profile = ({ user, language }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Ahmad Mohamed',
    email: user?.email || 'ahmad@example.com',
    phone: '+20 123 456 7890',
    location: 'Cairo, Egypt',
    title: 'Software Engineer',
    company: 'Tech Solutions Inc.',
    experience: '5 years',
    education: 'Computer Science, Cairo University'
  });

  const translations = {
    en: {
      title: 'Profile',
      subtitle: 'Manage your personal information',
      personalInfo: 'Personal Information',
      professionalInfo: 'Professional Information',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location',
      jobTitle: 'Job Title',
      company: 'Company',
      experience: 'Years of Experience',
      education: 'Education',
      edit: 'Edit Profile',
      save: 'Save Changes',
      cancel: 'Cancel',
      changePhoto: 'Change Photo'
    },
    ar: {
      title: 'الملف الشخصي',
      subtitle: 'إدارة معلوماتك الشخصية',
      personalInfo: 'المعلومات الشخصية',
      professionalInfo: 'المعلومات المهنية',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      location: 'الموقع',
      jobTitle: 'المسمى الوظيفي',
      company: 'الشركة',
      experience: 'سنوات الخبرة',
      education: 'التعليم',
      edit: 'تعديل الملف',
      save: 'حفظ التغييرات',
      cancel: 'إلغاء',
      changePhoto: 'تغيير الصورة'
    }
  };

  const t = translations[language];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Photo */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto">
                  <User className="w-16 h-16 text-white" />
                </div>
                <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50">
                  <Camera className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">{profileData.name}</h3>
              <p className="text-gray-600 mb-4">{profileData.title}</p>
              <Button variant="outline" className="w-full">
                <Camera className="w-4 h-4 mr-2" />
                {t.changePhoto}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t.personalInfo}</CardTitle>
                <CardDescription>Your basic personal details</CardDescription>
              </div>
              <Button
                variant={isEditing ? "default" : "outline"}
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              >
                {isEditing ? (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {t.save}
                  </>
                ) : (
                  <>
                    <Edit className="w-4 h-4 mr-2" />
                    {t.edit}
                  </>
                )}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.name}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <User className="w-4 h-4 text-gray-500" />
                      <span>{profileData.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.email}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <span>{profileData.email}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.phone}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span>{profileData.phone}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.location}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.location}
                      onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span>{profileData.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card>
            <CardHeader>
              <CardTitle>{t.professionalInfo}</CardTitle>
              <CardDescription>Your career and educational background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.jobTitle}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.title}
                      onChange={(e) => setProfileData({...profileData, title: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <Briefcase className="w-4 h-4 text-gray-500" />
                      <span>{profileData.title}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.company}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.company}
                      onChange={(e) => setProfileData({...profileData, company: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <Briefcase className="w-4 h-4 text-gray-500" />
                      <span>{profileData.company}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.experience}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.experience}
                      onChange={(e) => setProfileData({...profileData, experience: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <Badge variant="secondary">{profileData.experience}</Badge>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.education}
                  </label>
                  {isEditing ? (
                    <Input
                      value={profileData.education}
                      onChange={(e) => setProfileData({...profileData, education: e.target.value})}
                      className="h-10"
                    />
                  ) : (
                    <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                      <GraduationCap className="w-4 h-4 text-gray-500" />
                      <span>{profileData.education}</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {isEditing && (
            <div className="flex space-x-4">
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                <Save className="w-4 h-4 mr-2" />
                {t.save}
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                {t.cancel}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

