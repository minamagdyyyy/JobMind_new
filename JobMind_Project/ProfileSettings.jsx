import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Save, 
  Edit,
  Linkedin,
  Globe,
  Briefcase,
  Calendar
} from 'lucide-react';

const ProfileSettings = ({ language }) => {
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    website: '',
    linkedinUrl: '',
    jobTitle: '',
    company: '',
    profilePicture: null
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);

  const translations = {
    en: {
      title: 'Profile Settings',
      subtitle: 'Manage your personal information and profile details',
      personalInfo: 'Personal Information',
      contactInfo: 'Contact Information',
      professionalInfo: 'Professional Information',
      profilePicture: 'Profile Picture',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location',
      bio: 'Bio',
      bioPlaceholder: 'Tell us about yourself...',
      website: 'Website',
      linkedinUrl: 'LinkedIn Profile',
      jobTitle: 'Job Title',
      company: 'Company',
      editProfile: 'Edit Profile',
      saveChanges: 'Save Changes',
      cancel: 'Cancel',
      uploadPhoto: 'Upload Photo',
      changePhoto: 'Change Photo',
      removePhoto: 'Remove Photo',
      saving: 'Saving...',
      profileUpdated: 'Profile updated successfully!',
      required: 'Required',
      optional: 'Optional'
    },
    ar: {
      title: 'إعدادات الملف الشخصي',
      subtitle: 'إدارة معلوماتك الشخصية وتفاصيل ملفك الشخصي',
      personalInfo: 'المعلومات الشخصية',
      contactInfo: 'معلومات الاتصال',
      professionalInfo: 'المعلومات المهنية',
      profilePicture: 'الصورة الشخصية',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      location: 'الموقع',
      bio: 'نبذة شخصية',
      bioPlaceholder: 'أخبرنا عن نفسك...',
      website: 'الموقع الإلكتروني',
      linkedinUrl: 'ملف LinkedIn الشخصي',
      jobTitle: 'المسمى الوظيفي',
      company: 'الشركة',
      editProfile: 'تعديل الملف الشخصي',
      saveChanges: 'حفظ التغييرات',
      cancel: 'إلغاء',
      uploadPhoto: 'رفع صورة',
      changePhoto: 'تغيير الصورة',
      removePhoto: 'حذف الصورة',
      saving: 'جاري الحفظ...',
      profileUpdated: 'تم تحديث الملف الشخصي بنجاح!',
      required: 'مطلوب',
      optional: 'اختياري'
    }
  };

  const t = translations[language];

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      // In a real application, fetch from API
      const mockProfile = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, NY',
        bio: 'Experienced software engineer with a passion for creating innovative solutions.',
        website: 'https://johndoe.com',
        linkedinUrl: 'https://linkedin.com/in/johndoe',
        jobTitle: 'Senior Software Engineer',
        company: 'Tech Corp',
        profilePicture: null
      };
      
      setProfile(mockProfile);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfilePicturePreview(e.target.result);
        setProfile(prev => ({
          ...prev,
          profilePicture: file
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfilePicture = () => {
    setProfilePicturePreview(null);
    setProfile(prev => ({
      ...prev,
      profilePicture: null
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    
    try {
      // In a real application, send to API
      const formData = new FormData();
      Object.keys(profile).forEach(key => {
        if (profile[key] !== null && profile[key] !== '') {
          formData.append(key, profile[key]);
        }
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsEditing(false);
      alert(t.profileUpdated);
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setProfilePicturePreview(null);
    loadProfile(); // Reload original data
  };

  const getInitials = () => {
    return `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="space-y-6">
        {/* Profile Picture */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Camera className="w-5 h-5" />
              <span>{t.profilePicture}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-6">
              <Avatar className="w-24 h-24">
                <AvatarImage 
                  src={profilePicturePreview || profile.profilePicture} 
                  alt="Profile" 
                />
                <AvatarFallback className="text-xl">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex space-x-3">
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePictureChange}
                      className="hidden"
                      disabled={!isEditing}
                    />
                    <Button 
                      variant="outline" 
                      disabled={!isEditing}
                      className="pointer-events-none"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      {profile.profilePicture ? t.changePhoto : t.uploadPhoto}
                    </Button>
                  </label>
                  
                  {(profile.profilePicture || profilePicturePreview) && isEditing && (
                    <Button 
                      variant="outline" 
                      onClick={removeProfilePicture}
                      className="text-red-600 hover:text-red-700"
                    >
                      {t.removePhoto}
                    </Button>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Recommended: Square image, at least 400x400px
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>{t.personalInfo}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.firstName} <span className="text-red-500">*</span>
                </label>
                <Input
                  value={profile.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  disabled={!isEditing}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.lastName} <span className="text-red-500">*</span>
                </label>
                <Input
                  value={profile.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  disabled={!isEditing}
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">{t.bio}</label>
              <Textarea
                value={profile.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder={t.bioPlaceholder}
                disabled={!isEditing}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>{t.contactInfo}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                {t.email} <span className="text-red-500">*</span>
              </label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={!isEditing}
                required
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">{t.phone}</label>
                <Input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.location}</label>
                <Input
                  value={profile.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  disabled={!isEditing}
                  placeholder="City, Country"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span>{t.professionalInfo}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">{t.jobTitle}</label>
                <Input
                  value={profile.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  disabled={!isEditing}
                  placeholder="Software Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.company}</label>
                <Input
                  value={profile.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  disabled={!isEditing}
                  placeholder="Company Name"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">{t.website}</label>
              <Input
                type="url"
                value={profile.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                disabled={!isEditing}
                placeholder="https://yourwebsite.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">{t.linkedinUrl}</label>
              <Input
                type="url"
                value={profile.linkedinUrl}
                onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                disabled={!isEditing}
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3">
          {isEditing ? (
            <>
              <Button 
                variant="outline" 
                onClick={handleCancel}
                disabled={loading}
              >
                {t.cancel}
              </Button>
              <Button 
                onClick={handleSave}
                disabled={loading || !profile.firstName || !profile.lastName || !profile.email}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Save className="w-4 h-4 mr-2" />
                {loading ? t.saving : t.saveChanges}
              </Button>
            </>
          ) : (
            <Button 
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Edit className="w-4 h-4 mr-2" />
              {t.editProfile}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;

