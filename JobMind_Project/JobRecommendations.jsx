import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  DollarSign, 
  Star, 
  Search,
  Filter,
  ExternalLink,
  Linkedin,
  RefreshCw,
  User,
  Building,
  Calendar
} from 'lucide-react';

const JobRecommendations = ({ language }) => {
  const [jobs, setJobs] = useState([]);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [linkedinConnected, setLinkedinConnected] = useState(false);
  const [linkedinProfile, setLinkedinProfile] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilters, setSearchFilters] = useState({
    location: '',
    experience_level: '',
    job_type: ''
  });

  const translations = {
    en: {
      title: 'Job Recommendations',
      subtitle: 'Find your perfect job match with AI-powered recommendations',
      connectLinkedIn: 'Connect LinkedIn',
      linkedInConnected: 'LinkedIn Connected',
      disconnect: 'Disconnect',
      getRecommendations: 'Get Recommendations',
      searchJobs: 'Search Jobs',
      searchPlaceholder: 'Search for jobs...',
      location: 'Location',
      experienceLevel: 'Experience Level',
      jobType: 'Job Type',
      applyFilters: 'Apply Filters',
      clearFilters: 'Clear Filters',
      matchScore: 'Match Score',
      matchingSkills: 'Matching Skills',
      requirements: 'Requirements',
      description: 'Description',
      applyNow: 'Apply Now',
      viewDetails: 'View Details',
      postedOn: 'Posted on',
      noJobs: 'No jobs found',
      loadingJobs: 'Loading jobs...',
      connectFirst: 'Connect your LinkedIn account to get personalized recommendations',
      recommendedForYou: 'Recommended for You',
      searchResults: 'Search Results',
      totalJobs: 'Total Jobs',
      refreshRecommendations: 'Refresh Recommendations',
      fullTime: 'Full-time',
      partTime: 'Part-time',
      contract: 'Contract',
      remote: 'Remote',
      entryLevel: 'Entry-level',
      midLevel: 'Mid-level',
      senior: 'Senior',
      executive: 'Executive'
    },
    ar: {
      title: 'توصيات الوظائف',
      subtitle: 'اعثر على الوظيفة المثالية مع توصيات مدعومة بالذكاء الاصطناعي',
      connectLinkedIn: 'ربط LinkedIn',
      linkedInConnected: 'تم ربط LinkedIn',
      disconnect: 'قطع الاتصال',
      getRecommendations: 'الحصول على التوصيات',
      searchJobs: 'البحث عن وظائف',
      searchPlaceholder: 'البحث عن وظائف...',
      location: 'الموقع',
      experienceLevel: 'مستوى الخبرة',
      jobType: 'نوع الوظيفة',
      applyFilters: 'تطبيق المرشحات',
      clearFilters: 'مسح المرشحات',
      matchScore: 'نقاط التطابق',
      matchingSkills: 'المهارات المطابقة',
      requirements: 'المتطلبات',
      description: 'الوصف',
      applyNow: 'تقدم الآن',
      viewDetails: 'عرض التفاصيل',
      postedOn: 'تم النشر في',
      noJobs: 'لم يتم العثور على وظائف',
      loadingJobs: 'جاري تحميل الوظائف...',
      connectFirst: 'اربط حساب LinkedIn الخاص بك للحصول على توصيات شخصية',
      recommendedForYou: 'موصى لك',
      searchResults: 'نتائج البحث',
      totalJobs: 'إجمالي الوظائف',
      refreshRecommendations: 'تحديث التوصيات',
      fullTime: 'دوام كامل',
      partTime: 'دوام جزئي',
      contract: 'عقد',
      remote: 'عن بُعد',
      entryLevel: 'مستوى مبتدئ',
      midLevel: 'مستوى متوسط',
      senior: 'كبير',
      executive: 'تنفيذي'
    }
  };

  const t = translations[language];

  useEffect(() => {
    checkLinkedInConnection();
  }, []);

  const checkLinkedInConnection = async () => {
    try {
      const response = await fetch('/api/linkedin/connection-status', {
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        setLinkedinConnected(data.is_connected);
        setLinkedinProfile(data.profile);
        
        if (data.is_connected) {
          // Automatically get recommendations if connected
          getJobRecommendations();
        }
      }
    } catch (error) {
      console.error('Error checking LinkedIn connection:', error);
    }
  };

  const connectLinkedIn = async () => {
    try {
      const response = await fetch('/api/linkedin/auth-url', {
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Redirect to LinkedIn OAuth
        window.location.href = data.auth_url;
      } else {
        alert('Failed to get LinkedIn authorization URL');
      }
    } catch (error) {
      console.error('Error connecting to LinkedIn:', error);
      alert('Failed to connect to LinkedIn');
    }
  };

  const disconnectLinkedIn = async () => {
    try {
      const response = await fetch('/api/linkedin/disconnect', {
        method: 'POST',
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        setLinkedinConnected(false);
        setLinkedinProfile(null);
        setRecommendations(null);
        setJobs([]);
      } else {
        alert('Failed to disconnect LinkedIn');
      }
    } catch (error) {
      console.error('Error disconnecting LinkedIn:', error);
      alert('Failed to disconnect LinkedIn');
    }
  };

  const getJobRecommendations = async () => {
    if (!linkedinConnected) {
      alert(t.connectFirst);
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('/api/linkedin/job-recommendations', {
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        setRecommendations(data.recommendations);
        setJobs(data.recommendations.jobs);
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error getting job recommendations:', error);
      alert('Failed to get job recommendations');
    } finally {
      setLoading(false);
    }
  };

  const searchJobs = async () => {
    setLoading(true);
    
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('query', searchQuery);
      if (searchFilters.location) params.append('location', searchFilters.location);
      if (searchFilters.experience_level) params.append('experience_level', searchFilters.experience_level);
      if (searchFilters.job_type) params.append('job_type', searchFilters.job_type);
      
      const response = await fetch(`/api/linkedin/job-search?${params.toString()}`, {
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.success) {
        setJobs(data.results.jobs);
        setRecommendations(null); // Clear recommendations when searching
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error searching jobs:', error);
      alert('Failed to search jobs');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSearchFilters({
      location: '',
      experience_level: '',
      job_type: ''
    });
    setJobs([]);
    setRecommendations(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US');
  };

  const getMatchScoreColor = (score) => {
    if (score >= 30) return 'bg-green-500';
    if (score >= 20) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mb-4">
          <Briefcase className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h1>
        <p className="text-xl text-gray-600">{t.subtitle}</p>
      </div>

      {/* LinkedIn Connection Status */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Linkedin className="w-5 h-5 text-blue-600" />
            <span>LinkedIn Integration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {linkedinConnected ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold">
                    {linkedinProfile?.first_name} {linkedinProfile?.last_name}
                  </p>
                  <p className="text-sm text-gray-600">{linkedinProfile?.headline}</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {t.linkedInConnected}
                  </Badge>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button onClick={getJobRecommendations} disabled={loading}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {t.getRecommendations}
                </Button>
                <Button variant="outline" onClick={disconnectLinkedIn}>
                  {t.disconnect}
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Linkedin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">{t.connectFirst}</p>
              <Button onClick={connectLinkedIn} className="bg-blue-600 hover:bg-blue-700">
                <Linkedin className="w-4 h-4 mr-2" />
                {t.connectLinkedIn}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="w-5 h-5" />
            <span>{t.searchJobs}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-4">
            <div className="flex-1">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
              />
            </div>
            <Button onClick={searchJobs} disabled={loading}>
              <Search className="w-4 h-4 mr-2" />
              {t.searchJobs}
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t.location}</label>
              <Input
                value={searchFilters.location}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, location: e.target.value }))}
                placeholder="New York, Remote..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t.experienceLevel}</label>
              <select
                value={searchFilters.experience_level}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, experience_level: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Levels</option>
                <option value="entry">{t.entryLevel}</option>
                <option value="mid">{t.midLevel}</option>
                <option value="senior">{t.senior}</option>
                <option value="executive">{t.executive}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t.jobType}</label>
              <select
                value={searchFilters.job_type}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, job_type: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Types</option>
                <option value="full-time">{t.fullTime}</option>
                <option value="part-time">{t.partTime}</option>
                <option value="contract">{t.contract}</option>
              </select>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <Button variant="outline" onClick={clearFilters}>
              {t.clearFilters}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Header */}
      {(recommendations || jobs.length > 0) && (
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              {recommendations ? t.recommendedForYou : t.searchResults}
            </h2>
            <div className="text-sm text-gray-600">
              {t.totalJobs}: {jobs.length}
            </div>
          </div>
          
          {recommendations && (
            <div className="mt-2 text-sm text-gray-600">
              Generated at: {new Date(recommendations.generated_at).toLocaleString()}
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">{t.loadingJobs}</p>
        </div>
      )}

      {/* Jobs List */}
      {!loading && jobs.length > 0 && (
        <div className="space-y-6">
          {jobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                      {job.match_score !== undefined && (
                        <Badge className={`${getMatchScoreColor(job.match_score)} text-white`}>
                          {t.matchScore}: {job.match_score}%
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <Building className="w-4 h-4" />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{job.job_type}</span>
                      </div>
                      {job.salary_range && (
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>{job.salary_range}</span>
                        </div>
                      )}
                    </div>
                    
                    <p className="text-gray-700 mb-4 line-clamp-3">{job.description}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">{t.requirements}</h4>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.map((req, index) => (
                            <Badge 
                              key={index} 
                              variant="outline"
                              className={job.matching_skills && job.matching_skills.includes(req.toLowerCase()) 
                                ? 'border-green-500 text-green-700 bg-green-50' 
                                : ''
                              }
                            >
                              {req}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      {job.matching_skills && job.matching_skills.length > 0 && (
                        <div>
                          <h4 className="font-medium text-green-700 mb-2">{t.matchingSkills}</h4>
                          <div className="flex flex-wrap gap-2">
                            {job.matching_skills.map((skill, index) => (
                              <Badge key={index} className="bg-green-100 text-green-800">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{t.postedOn} {formatDate(job.posted_date)}</span>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {t.viewDetails}
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      {t.applyNow}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* No Jobs Found */}
      {!loading && jobs.length === 0 && !linkedinConnected && (
        <div className="text-center py-12">
          <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">{t.connectFirst}</p>
        </div>
      )}

      {!loading && jobs.length === 0 && linkedinConnected && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">{t.noJobs}</p>
        </div>
      )}
    </div>
  );
};

export default JobRecommendations;

