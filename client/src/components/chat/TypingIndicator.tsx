import { Bot } from "lucide-react"
import { Card } from "../ui/card"

export function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-6 animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
        <Bot className="h-4 w-4" />
      </div>
      
      <Card className="p-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-0 shadow-sm">
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce"></div>
          </div>
          <span className="text-sm text-muted-foreground ml-2">AI is thinking...</span>
        </div>
      </Card>
    </div>
  )
}