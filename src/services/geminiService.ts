import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GOOGLE_GEMINI_API_KEY;
console.log("Api key:", API_KEY);

if (!API_KEY) {
  throw new Error('VITE_GOOGLE_GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(API_KEY);

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface QuestionContext {
  subject: string;
  chapter: string;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: string;
}

class GeminiService {
  private model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  async sendMessage(
    message: string, 
    questionContext: QuestionContext,
    chatHistory: ChatMessage[] = []
  ): Promise<string> {
    try {
      // Build context prompt with question details
      const contextPrompt = `
You are an AI tutor helping a student understand academic concepts. Here's the context:

Subject: ${questionContext.subject}
Chapter: ${questionContext.chapter}
Topic: ${questionContext.topic}

Current Question: "${questionContext.question}"
Options: ${questionContext.options.map((opt, i) => `${String.fromCharCode(65 + i)}. ${opt}`).join('\n')}
Correct Answer: ${String.fromCharCode(65 + questionContext.correctAnswer)}. ${questionContext.options[questionContext.correctAnswer]}
Difficulty: ${questionContext.difficulty}

Explanation: ${questionContext.explanation}

Previous conversation:
${chatHistory.slice(-6).map(msg => `${msg.role}: ${msg.content}`).join('\n')}

Student's current question: "${message}"

Please provide a helpful, educational response that:
1. Directly addresses the student's question
2. Uses the question context to provide relevant explanations
3. Breaks down complex concepts into understandable steps
4. Encourages learning and understanding
5. Keeps responses concise but informative (2-4 sentences)

Respond as a friendly, knowledgeable tutor.
`;

      const result = await this.model.generateContent(contextPrompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Failed to get response from AI tutor. Please try again.');
    }
  }

  async translateToNepali(text: string): Promise<string> {
    try {
      const prompt = `
Please translate the following educational content to Nepali language. 
Keep technical terms in English if they don't have common Nepali equivalents, 
but provide Nepali explanations where appropriate.

Text to translate: "${text}"

Provide only the Nepali translation:
`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Translation error:', error);
      throw new Error('Failed to translate to Nepali. Please try again.');
    }
  }
}

export const geminiService = new GeminiService();