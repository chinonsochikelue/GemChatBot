import { Sparkles, MessageCircle, Zap, Shield } from "lucide-react"
import { Card } from "../ui/card"

export function WelcomeMessage() {
  const features = [
    {
      icon: MessageCircle,
      title: "Natural Conversations",
      description: "Chat naturally with advanced AI"
    },
    {
      icon: Zap,
      title: "Instant Responses",
      description: "Get quick and accurate answers"
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your conversations are private"
    }
  ]

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="text-center mb-8 animate-in fade-in-50 duration-500">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="h-8 w-8 text-purple-500" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome to AI Chatbot
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Start a conversation with our AI assistant powered by Google Gemini. 
          Ask questions, get help, or just chat!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl w-full mb-8">
        {features.map((feature, index) => (
          <Card 
            key={feature.title}
            className="p-4 text-center bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-0 shadow-sm hover:shadow-md transition-all duration-200 animate-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <feature.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
            <p className="text-xs text-muted-foreground">{feature.description}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800 max-w-md">
        <p className="text-sm text-center text-muted-foreground">
          💡 <strong>Tip:</strong> Try asking about anything - from general questions to creative writing, 
          problem-solving, or explanations!
        </p>
      </Card>
    </div>
  )
}