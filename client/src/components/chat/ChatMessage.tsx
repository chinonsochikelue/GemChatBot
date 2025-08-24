import { Bot, User, Copy, Check } from "lucide-react"
import { Button } from "../ui/button"
import { Card } from "../ui/card"
import { useState } from "react"
import { cn } from "@/lib/utils"

export interface Message {
  _id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy message:', error)
    }
  }

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date)
  }

  return (
    <div className={cn(
      "flex gap-3 mb-6 animate-in slide-in-from-bottom-2 duration-300",
      message.isUser ? "flex-row-reverse" : "flex-row"
    )}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
        message.isUser 
          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" 
          : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white"
      )}>
        {message.isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      
      <div className={cn(
        "flex flex-col max-w-[80%] md:max-w-[70%]",
        message.isUser ? "items-end" : "items-start"
      )}>
        <Card className={cn(
          "p-4 shadow-sm border-0 backdrop-blur-sm",
          message.isUser 
            ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white ml-auto" 
            : "bg-white/70 dark:bg-gray-800/70 text-foreground"
        )}>
          <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {message.content}
          </div>
          {!message.isUser && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="mt-2 h-6 px-2 text-xs opacity-70 hover:opacity-100"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 mr-1" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 mr-1" />
                  Copy
                </>
              )}
            </Button>
          )}
        </Card>
        <span className="text-xs text-muted-foreground mt-1 px-1">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  )
}