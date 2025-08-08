import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Send, 
  MessageSquare, 
  User, 
  Bot, 
  Lightbulb,
  FileText,
  Award,
  Briefcase
} from 'lucide-react';

const ChatCV = ({ language }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [interviewStats, setInterviewStats] = useState(null);
  const messagesEndRef = useRef(null);

  const translations = {
    en: {
      title: 'ChatCV - AI Interview Assistant',
      subtitle: 'Practice job interviews with AI',
      placeholder: 'Type your answer...',
      send: 'Send',
      quickSuggestions: 'Quick Actions',
      startInterview: 'Start New Interview',
      interviewMode: 'Interview Practice Mode',
      cvMode: 'CV Assistance Mode',
      professionalSummary: 'Professional summary',
      achievements: 'Achievements',
      formatTips: 'Format tips',
      skillsSection: 'Skills section',
      experienceOptimization: 'Experience optimization',
      atsOptimization: 'ATS optimization',
      initialMessage: "Hello! I'm your AI interview assistant. I can help you practice job interviews or assist with CV creation. What would you like to do?",
      typing: 'AI is typing...',
      questionsAnswered: 'Questions Answered',
      interviewProgress: 'Interview Progress'
    },
    ar: {
      title: 'مساعد السيرة الذاتية - مساعد المقابلات الذكي',
      subtitle: 'تدرب على مقابلات العمل مع الذكاء الاصطناعي',
      placeholder: 'اكتب إجابتك...',
      send: 'إرسال',
      quickSuggestions: 'إجراءات سريعة',
      startInterview: 'بدء مقابلة جديدة',
      interviewMode: 'وضع التدريب على المقابلات',
      cvMode: 'وضع مساعدة السيرة الذاتية',
      professionalSummary: 'الملخص المهني',
      achievements: 'الإنجازات',
      formatTips: 'نصائح التنسيق',
      skillsSection: 'قسم المهارات',
      experienceOptimization: 'تحسين الخبرة',
      atsOptimization: 'تحسين ATS',
      initialMessage: 'مرحباً! أنا مساعدك الذكي للمقابلات. يمكنني مساعدتك في التدرب على مقابلات العمل أو المساعدة في إنشاء السيرة الذاتية. ماذا تريد أن تفعل؟',
      typing: 'الذكاء الاصطناعي يكتب...',
      questionsAnswered: 'الأسئلة المجابة',
      interviewProgress: 'تقدم المقابلة'
    }
  };

  const t = translations[language];

  const quickSuggestions = [
    { id: 1, text: t.startInterview, icon: MessageSquare, color: 'bg-blue-100 text-blue-800', action: 'start_interview' },
    { id: 2, text: t.professionalSummary, icon: User, color: 'bg-green-100 text-green-800', action: 'cv_help' },
    { id: 3, text: t.achievements, icon: Award, color: 'bg-purple-100 text-purple-800', action: 'cv_help' },
    { id: 4, text: t.formatTips, icon: FileText, color: 'bg-orange-100 text-orange-800', action: 'cv_help' },
    { id: 5, text: t.skillsSection, icon: Lightbulb, color: 'bg-indigo-100 text-indigo-800', action: 'cv_help' },
    { id: 6, text: t.atsOptimization, icon: Briefcase, color: 'bg-pink-100 text-pink-800', action: 'cv_help' }
  ];

  useEffect(() => {
    // Add initial message
    setMessages([
      {
        id: 1,
        text: t.initialMessage,
        sender: 'ai',
        timestamp: new Date()
      }
    ]);
  }, [language]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chatbot/chat', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          session_id: sessionId || 'default',
          language: language
        }),
      });

      const data = await response.json();

      if (data.success) {
        const aiMessage = {
          id: Date.now() + 1,
          text: data.response,
          sender: 'ai',
          timestamp: new Date(),
          type: data.type,
          category: data.category
        };
        
        setMessages(prev => [...prev, aiMessage]);
        
        // Update interview stats if available
        if (data.question_number > 0) {
          fetchInterviewStats();
        }
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: language === 'ar' 
          ? 'عذراً، حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.'
          : 'Sorry, there was a connection error. Please try again.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const startNewInterview = async () => {
    try {
      const response = await fetch('/api/chatbot/start-interview', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: language
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSessionId(data.session_id);
        setMessages([{
          id: Date.now(),
          text: data.response,
          sender: 'ai',
          timestamp: new Date(),
          type: data.type,
          category: data.category
        }]);
        fetchInterviewStats();
      }
    } catch (error) {
      console.error('Failed to start interview:', error);
    }
  };

  const fetchInterviewStats = async () => {
    if (!sessionId) return;
    
    try {
      const response = await fetch(`/api/chatbot/interview-stats/${sessionId}`, {
        credentials: 'include'
      });
      
      const data = await response.json();
      if (data.success) {
        setInterviewStats(data.stats);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const handleQuickSuggestion = (suggestion) => {
    if (suggestion.action === 'start_interview') {
      startNewInterview();
    } else {
      handleSendMessage(suggestion.text);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-4">
          <MessageSquare className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      {/* Chat Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card className="mb-6">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-purple-600" />
                <span>AI Assistant</span>
                {interviewStats && (
                  <Badge variant="secondary" className="ml-auto">
                    {t.questionsAnswered}: {interviewStats.questions_answered}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
        
        <CardContent>
          {/* Messages */}
          <div className="h-96 overflow-y-auto mb-6 space-y-4 p-4 bg-gray-50 rounded-lg">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.sender === 'ai' && (
                      <Bot className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
                    )}
                    {message.sender === 'user' && (
                      <User className="w-4 h-4 text-white mt-1 flex-shrink-0" />
                    )}
                    <p className="text-sm leading-relaxed">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-900 border border-gray-200 px-4 py-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-purple-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                    <span className="text-sm text-gray-500">{t.typing}</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex space-x-3">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t.placeholder}
              className="flex-1 h-12"
            />
            <Button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isTyping}
              className="h-12 px-6 bg-blue-600 hover:bg-blue-700"
            >
              <Send className="w-4 h-4" />
            </Card>
          </div>
        </div>

        {/* Interview Stats Sidebar */}
        {interviewStats && (
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t.interviewProgress}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{t.questionsAnswered}</span>
                    <span>{interviewStats.questions_answered}/10</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${interviewStats.completion_percentage}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm mb-2">Categories Covered:</h4>
                  <div className="flex flex-wrap gap-1">
                    {interviewStats.categories_covered.map((category, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <Badge 
                    variant={interviewStats.interview_stage === 'end' ? 'default' : 'secondary'}
                    className="w-full justify-center"
                  >
                    Stage: {interviewStats.interview_stage}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Quick Suggestions - Improved Layout */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t.quickSuggestions}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickSuggestions.map((suggestion) => {
              const Icon = suggestion.icon;
              return (
                <Button
                  key={suggestion.id}
                  variant="outline"
                  onClick={() => handleQuickSuggestion(suggestion)}
                  className="h-auto p-4 flex items-center justify-start space-x-3 hover:bg-gray-50"
                >
                  <div className={`p-2 rounded-lg ${suggestion.color.replace('text-', 'bg-').replace('800', '500')}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-left">{suggestion.text}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatCV;

