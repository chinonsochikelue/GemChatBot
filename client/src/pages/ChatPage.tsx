import { useState, useCallback } from "react"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { ChatContainer } from "../components/chat/ChatContainer"
import { ChatInput } from "../components/chat/ChatInput"
import { Message } from "../components/chat/ChatMessage"
import { sendMessage } from "../api/chat"
import { useToast } from "../hooks/useToast"

export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isConnected, setIsConnected] = useState(true)
  const { toast } = useToast()

  const handleSendMessage = useCallback(async (content: string) => {
    console.log('ChatPage: Sending message:', content)
    
    // Add user message immediately
    const userMessage: Message = {
      _id: Date.now().toString(),
      content,
      isUser: true,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await sendMessage({ message: content, conversationHistory: messages })
      console.log('ChatPage: Received response:', response)
      
      // Add AI response
      const aiMessage: Message = {
        _id: (Date.now() + 1).toString(),
        content: response.response,
        isUser: false,
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, aiMessage])
      setIsConnected(true)
    } catch (error) {
      console.error('ChatPage: Error sending message:', error)
      setIsConnected(false)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }, [messages, toast])

  const handleClearChat = useCallback(() => {
    console.log('ChatPage: Clearing chat')
    setMessages([])
    toast({
      title: "Chat Cleared",
      description: "Your conversation has been cleared.",
    })
  }, [toast])

  return (
    <div className="flex flex-col h-screen">
      <Header onClearChat={handleClearChat} isConnected={isConnected} />
      
      <div className="flex-1 flex flex-col pt-16 pb-20">
        <ChatContainer messages={messages} isLoading={isLoading} />
        
        <div className="px-4 pb-4">
          <div className="max-w-4xl mx-auto">
            <ChatInput 
              onSendMessage={handleSendMessage} 
              isLoading={isLoading}
              disabled={!isConnected}
            />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}