import api from './api';

export interface ChatMessage {
  _id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export interface SendMessageRequest {
  message: string;
  conversationHistory: ChatMessage[];
}

export interface SendMessageResponse {
  response: string;
  conversationId?: string;
}

// Description: Send a message to the AI chatbot and get a response
// Endpoint: POST /api/chat/message
// Request: { message: string, conversationHistory: Array<ChatMessage> }
// Response: { response: string, conversationId?: string }
export const sendMessage = async (data: SendMessageRequest): Promise<SendMessageResponse> => {
  console.log('API: Sending message to chatbot:', data.message);
  
  // Mocking the response with realistic AI responses
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        "Hello! I'm your AI assistant powered by Google Gemini. How can I help you today?",
        "That's a great question! Let me think about that for a moment. Based on my understanding, I'd say that this topic involves several key considerations that we should explore together.",
        "I understand what you're asking about. Here's my perspective on this matter, and I hope it helps clarify things for you.",
        "Thank you for sharing that with me. I find this topic quite interesting, and there are several angles we could explore to give you a comprehensive answer.",
        "That's an excellent point you've raised. Let me break this down into a few key areas that might be helpful for your understanding.",
        "I appreciate you bringing this up. This is actually a common question, and I'm happy to help explain the various aspects involved.",
        "What you're describing touches on some important concepts. Let me walk you through my thoughts on this step by step.",
        "I can definitely help you with that! This is something I've been trained to assist with, and I have some insights that might be valuable.",
        "That's a thoughtful question that deserves a detailed response. Let me share what I know about this topic and how it might apply to your situation.",
        "I'm glad you asked about this! It's a topic that many people find confusing, but I think I can help clarify the key points for you."
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      resolve({
        response: randomResponse,
        conversationId: `conv_${Date.now()}`
      });
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  });
  
  // Uncomment the below lines to make an actual API call
  try {
    const response = await api.post('/api/chat/message', data);
    return response.data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || error.message);
  }
};

// Description: Get chat conversation history
// Endpoint: GET /api/chat/history
// Request: { conversationId?: string }
// Response: { messages: Array<ChatMessage> }
export const getChatHistory = async (conversationId?: string) => {
  console.log('API: Getting chat history for conversation:', conversationId);
  
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        messages: []
      });
    }, 300);
  });
  
  // Uncomment the below lines to make an actual API call
  try {
    const response = await api.get(`/api/chat/history${conversationId ? `?conversationId=${conversationId}` : ''}`);
    return response.data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || error.message);
  }
};

// Description: Clear chat conversation
// Endpoint: DELETE /api/chat/clear
// Request: { conversationId?: string }
// Response: { success: boolean, message: string }
export const clearChat = async (conversationId?: string) => {
  console.log('API: Clearing chat for conversation:', conversationId);
  
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Chat cleared successfully'
      });
    }, 300);
  });
  
  // Uncomment the below lines to make an actual API call
  try {
    const response = await api.delete('/api/chat/clear', { data: { conversationId } });
    return response.data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || error.message);
  }
};