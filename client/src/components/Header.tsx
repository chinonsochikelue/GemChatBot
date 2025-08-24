import { MessageCircle, Trash2 } from "lucide-react"
import { Button } from "./ui/button"
import { ThemeToggle } from "./ui/theme-toggle"
import { Badge } from "./ui/badge"

interface HeaderProps {
  onClearChat: () => void
  isConnected: boolean
}

export function Header({ onClearChat, isConnected }: HeaderProps) {
  return (
    <header className="fixed top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Chatbot
            </span>
          </div>
          <Badge variant={isConnected ? "default" : "destructive"} className="ml-2">
            {isConnected ? "Online" : "Offline"}
          </Badge>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onClearChat}
            className="flex items-center gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
          >
            <Trash2 className="h-4 w-4" />
            Clear Chat
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}