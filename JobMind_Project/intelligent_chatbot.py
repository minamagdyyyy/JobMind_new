"""
Intelligent ChatCV Bot for JobMind
Simulates job interviews and provides dynamic CV feedback
"""

import random
import json
import os
from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
import openai

chatbot_bp = Blueprint('chatbot', __name__)

class IntelligentChatBot:
    def __init__(self):
        # Initialize OpenAI client
        self.client = openai.OpenAI(
            api_key=os.getenv('OPENAI_API_KEY'),
            base_url=os.getenv('OPENAI_API_BASE', 'https://api.openai.com/v1')
        )
        
        # Interview question categories
        self.question_categories = {
            'experience': [
                "Tell me about your most significant professional achievement.",
                "Describe a challenging project you worked on and how you overcame obstacles.",
                "What was your biggest failure and what did you learn from it?",
                "How do you handle working under pressure and tight deadlines?",
                "Describe a time when you had to work with a difficult team member."
            ],
            'skills': [
                "What technical skills do you consider your strongest assets?",
                "How do you stay updated with industry trends and new technologies?",
                "Describe a time when you had to learn a new skill quickly.",
                "What programming languages or tools are you most comfortable with?",
                "How would you rate your communication and leadership skills?"
            ],
            'motivation': [
                "Why are you interested in this position?",
                "What motivates you to perform your best work?",
                "Where do you see yourself in 5 years?",
                "What type of work environment brings out your best performance?",
                "Why are you looking to change jobs right now?"
            ],
            'behavioral': [
                "Describe a time when you had to make a difficult decision.",
                "How do you prioritize tasks when everything seems urgent?",
                "Tell me about a time you disagreed with your manager.",
                "Describe a situation where you had to adapt to significant changes.",
                "How do you handle constructive criticism?"
            ],
            'cv_specific': [
                "I notice you have experience in [field]. Can you elaborate on that?",
                "There's a gap in your employment history. Can you explain that?",
                "What specific achievements are you most proud of from your current role?",
                "How does your background prepare you for this position?",
                "What would you say is the common thread throughout your career?"
            ]
        }
        
        # Arabic translations
        self.arabic_questions = {
            'experience': [
                "أخبرني عن أهم إنجاز مهني حققته.",
                "صف مشروعاً صعباً عملت عليه وكيف تغلبت على العقبات.",
                "ما كان أكبر فشل لك وماذا تعلمت منه؟",
                "كيف تتعامل مع العمل تحت الضغط والمواعيد النهائية الضيقة؟",
                "صف وقتاً اضطررت فيه للعمل مع عضو فريق صعب المراس."
            ],
            'skills': [
                "ما هي المهارات التقنية التي تعتبرها أقوى أصولك؟",
                "كيف تبقى محدثاً بأحدث اتجاهات الصناعة والتقنيات الجديدة؟",
                "صف وقتاً اضطررت فيه لتعلم مهارة جديدة بسرعة.",
                "ما هي لغات البرمجة أو الأدوات التي تشعر بالراحة معها أكثر؟",
                "كيف تقيم مهاراتك في التواصل والقيادة؟"
            ],
            'motivation': [
                "لماذا أنت مهتم بهذا المنصب؟",
                "ما الذي يحفزك لتقديم أفضل أداء في العمل؟",
                "أين ترى نفسك خلال 5 سنوات؟",
                "ما نوع بيئة العمل التي تُخرج أفضل أداء لديك؟",
                "لماذا تبحث عن تغيير وظيفتك الآن؟"
            ],
            'behavioral': [
                "صف وقتاً اضطررت فيه لاتخاذ قرار صعب.",
                "كيف تحدد أولويات المهام عندما يبدو كل شيء عاجلاً؟",
                "أخبرني عن وقت اختلفت فيه مع مديرك.",
                "صف موقفاً اضطررت فيه للتكيف مع تغييرات كبيرة.",
                "كيف تتعامل مع النقد البناء؟"
            ],
            'cv_specific': [
                "ألاحظ أن لديك خبرة في [المجال]. هل يمكنك التوسع في ذلك؟",
                "هناك فجوة في تاريخ عملك. هل يمكنك شرح ذلك؟",
                "ما هي الإنجازات المحددة التي تفتخر بها أكثر من دورك الحالي؟",
                "كيف تؤهلك خلفيتك لهذا المنصب؟",
                "ما الخيط المشترك في مسيرتك المهنية؟"
            ]
        }
        
        # Conversation state tracking
        self.conversation_states = {}
    
    def get_random_question(self, language='en', category=None):
        """Get a random interview question"""
        if category is None:
            category = random.choice(list(self.question_categories.keys()))
        
        if language == 'ar':
            questions = self.arabic_questions.get(category, self.question_categories[category])
        else:
            questions = self.question_categories[category]
        
        return random.choice(questions), category
    
    def analyze_response_with_ai(self, user_response, question, language='en'):
        """Analyze user response using OpenAI"""
        try:
            system_prompt = """You are an expert HR interviewer and career coach. 
            Analyze the candidate's response and provide constructive feedback.
            Focus on:
            1. Content quality and relevance
            2. Communication skills
            3. Professional experience demonstration
            4. Areas for improvement
            5. Strengths highlighted
            
            Provide a balanced, encouraging but honest assessment.
            Keep feedback concise but actionable."""
            
            if language == 'ar':
                system_prompt = """أنت خبير في الموارد البشرية ومدرب مهني. 
                حلل إجابة المرشح وقدم تغذية راجعة بناءة.
                ركز على:
                1. جودة المحتوى والصلة بالموضوع
                2. مهارات التواصل
                3. إظهار الخبرة المهنية
                4. مجالات التحسين
                5. نقاط القوة المبرزة
                
                قدم تقييماً متوازناً ومشجعاً لكن صادقاً.
                اجعل التغذية الراجعة مختصرة لكن قابلة للتطبيق."""
            
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Question: {question}\nCandidate Response: {user_response}"}
                ],
                max_tokens=300,
                temperature=0.7
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            # Fallback response if OpenAI fails
            if language == 'ar':
                return "شكراً لإجابتك. هذه نقطة مثيرة للاهتمام. دعني أسألك سؤالاً آخر لنتعمق أكثر في خبراتك."
            else:
                return "Thank you for your response. That's an interesting point. Let me ask you another question to dive deeper into your experience."
    
    def generate_follow_up_question(self, user_response, previous_question, language='en'):
        """Generate a follow-up question based on user response"""
        try:
            system_prompt = """You are conducting a job interview. Based on the candidate's response, 
            generate a relevant follow-up question that:
            1. Digs deeper into their experience
            2. Explores specific examples or details
            3. Tests their problem-solving abilities
            4. Assesses their fit for the role
            
            Keep the question professional and engaging."""
            
            if language == 'ar':
                system_prompt = """أنت تجري مقابلة عمل. بناءً على إجابة المرشح، 
                اطرح سؤال متابعة ذي صلة يهدف إلى:
                1. التعمق أكثر في خبرته
                2. استكشاف أمثلة أو تفاصيل محددة
                3. اختبار قدراته على حل المشكلات
                4. تقييم مدى ملاءمته للدور
                
                اجعل السؤال مهنياً وجذاباً."""
            
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Previous Question: {previous_question}\nCandidate Response: {user_response}"}
                ],
                max_tokens=150,
                temperature=0.8
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            # Fallback to random question
            question, _ = self.get_random_question(language)
            return question
    
    def get_conversation_state(self, session_id):
        """Get or create conversation state for a session"""
        if session_id not in self.conversation_states:
            self.conversation_states[session_id] = {
                'questions_asked': 0,
                'categories_covered': [],
                'last_question': None,
                'last_category': None,
                'interview_stage': 'beginning'  # beginning, middle, end
            }
        return self.conversation_states[session_id]
    
    def process_message(self, message, session_id, language='en'):
        """Process user message and generate appropriate response"""
        state = self.get_conversation_state(session_id)
        
        # If this is the first message or a greeting
        if state['questions_asked'] == 0 or any(greeting in message.lower() for greeting in ['hello', 'hi', 'مرحبا', 'أهلا']):
            state['questions_asked'] = 1
            state['interview_stage'] = 'beginning'
            
            question, category = self.get_random_question(language, 'motivation')
            state['last_question'] = question
            state['last_category'] = category
            state['categories_covered'].append(category)
            
            if language == 'ar':
                intro = "مرحباً! أنا مساعدك الذكي لمحاكاة مقابلات العمل. سأطرح عليك أسئلة متنوعة لمساعدتك في التحضير للمقابلات الحقيقية. دعنا نبدأ:"
            else:
                intro = "Hello! I'm your AI interview assistant. I'll ask you various questions to help you prepare for real job interviews. Let's begin:"
            
            return {
                'response': f"{intro}\n\n{question}",
                'type': 'question',
                'category': category,
                'question_number': state['questions_asked']
            }
        
        # Process user's answer to previous question
        if state['last_question']:
            # Analyze the response
            feedback = self.analyze_response_with_ai(message, state['last_question'], language)
            
            # Determine next action based on interview stage
            state['questions_asked'] += 1
            
            if state['questions_asked'] <= 3:
                state['interview_stage'] = 'beginning'
            elif state['questions_asked'] <= 7:
                state['interview_stage'] = 'middle'
            else:
                state['interview_stage'] = 'end'
            
            # Generate next question
            if state['questions_asked'] < 10:  # Continue interview
                # Sometimes ask follow-up, sometimes new category
                if random.random() < 0.3:  # 30% chance of follow-up
                    next_question = self.generate_follow_up_question(message, state['last_question'], language)
                    category = state['last_category']
                else:
                    # Choose a new category we haven't covered much
                    available_categories = [cat for cat in self.question_categories.keys() 
                                          if state['categories_covered'].count(cat) < 2]
                    if not available_categories:
                        available_categories = list(self.question_categories.keys())
                    
                    category = random.choice(available_categories)
                    next_question, category = self.get_random_question(language, category)
                
                state['last_question'] = next_question
                state['last_category'] = category
                state['categories_covered'].append(category)
                
                return {
                    'response': f"{feedback}\n\n{next_question}",
                    'type': 'feedback_and_question',
                    'category': category,
                    'question_number': state['questions_asked']
                }
            else:
                # End interview
                if language == 'ar':
                    conclusion = "شكراً لك على المشاركة في هذه المقابلة التدريبية! لقد أجبت على أسئلة متنوعة وأظهرت خبراتك ومهاراتك. استمر في التدرب وستكون مستعداً للمقابلات الحقيقية. هل تريد بدء مقابلة جديدة؟"
                else:
                    conclusion = "Thank you for participating in this practice interview! You've answered various questions and demonstrated your experience and skills. Keep practicing and you'll be ready for real interviews. Would you like to start a new interview session?"
                
                # Reset state for potential new session
                self.conversation_states[session_id] = {
                    'questions_asked': 0,
                    'categories_covered': [],
                    'last_question': None,
                    'last_category': None,
                    'interview_stage': 'beginning'
                }
                
                return {
                    'response': f"{feedback}\n\n{conclusion}",
                    'type': 'conclusion',
                    'category': 'conclusion',
                    'question_number': state['questions_asked']
                }
        
        # Default response for unclear messages
        if language == 'ar':
            default_response = "أعتذر، لم أفهم طلبك. هل تريد بدء مقابلة تدريبية جديدة؟"
        else:
            default_response = "I'm sorry, I didn't understand your request. Would you like to start a new practice interview?"
        
        return {
            'response': default_response,
            'type': 'clarification',
            'category': 'general',
            'question_number': 0
        }

# Initialize the intelligent chatbot
intelligent_bot = IntelligentChatBot()

@chatbot_bp.route('/chat', methods=['POST'])
@cross_origin()
def chat_with_bot():
    """Handle chat messages with intelligent responses"""
    try:
        data = request.get_json()
        message = data.get('message', '')
        session_id = data.get('session_id', 'default')
        language = data.get('language', 'en')
        
        if not message.strip():
            return jsonify({
                'success': False,
                'error': 'Message cannot be empty'
            }), 400
        
        # Process message with intelligent bot
        response_data = intelligent_bot.process_message(message, session_id, language)
        
        return jsonify({
            'success': True,
            'response': response_data['response'],
            'type': response_data['type'],
            'category': response_data['category'],
            'question_number': response_data['question_number']
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@chatbot_bp.route('/start-interview', methods=['POST'])
@cross_origin()
def start_new_interview():
    """Start a new interview session"""
    try:
        data = request.get_json()
        session_id = data.get('session_id', f'session_{random.randint(1000, 9999)}')
        language = data.get('language', 'en')
        
        # Reset conversation state
        if session_id in intelligent_bot.conversation_states:
            del intelligent_bot.conversation_states[session_id]
        
        # Start with greeting message
        response_data = intelligent_bot.process_message('hello', session_id, language)
        
        return jsonify({
            'success': True,
            'session_id': session_id,
            'response': response_data['response'],
            'type': response_data['type'],
            'category': response_data['category'],
            'question_number': response_data['question_number']
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@chatbot_bp.route('/interview-stats/<session_id>', methods=['GET'])
@cross_origin()
def get_interview_stats(session_id):
    """Get interview statistics for a session"""
    try:
        state = intelligent_bot.get_conversation_state(session_id)
        
        return jsonify({
            'success': True,
            'stats': {
                'questions_answered': state['questions_asked'],
                'categories_covered': list(set(state['categories_covered'])),
                'interview_stage': state['interview_stage'],
                'completion_percentage': min(100, (state['questions_asked'] / 10) * 100)
            }
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

