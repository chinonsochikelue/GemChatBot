import { useEffect, useRef } from "react"
import { ChatMessage, Message } from "./ChatMessage"
import { TypingIndicator } from "./TypingIndicator"
import { WelcomeMessage } from "./WelcomeMessage"
import { ScrollArea } from "../ui/scroll-area"

interface ChatContainerProps {
  messages: Message[]
  isLoading: boolean
}

export function ChatContainer({ messages, isLoading }: ChatContainerProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  if (messages.length === 0 && !isLoading) {
    return <WelcomeMessage />
  }

  return (
    <ScrollArea className="flex-1 px-4" ref={scrollAreaRef}>
      <div className="max-w-4xl mx-auto py-6">
        {messages.map((message) => (
          <ChatMessage key={message._id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  )
}