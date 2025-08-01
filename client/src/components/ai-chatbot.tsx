import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Mic, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const examplePrompts = [
  "What is the OSI model?",
  "Explain subnetting in simple terms", 
  "Summarize Chapter 1 in Telugu"
];

const languages = [
  { value: "en", label: "English" },
  { value: "te", label: "Telugu" },
  { value: "ml", label: "Malayalam" }
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState("en");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `Thank you for your question about "${inputValue}". I'm your CN AI Tutor and I would provide a detailed explanation here. In a real implementation, this would connect to your AI service for actual responses in ${languages.find(l => l.value === language)?.label}.`,
        sender: "bot", 
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handlePromptClick = (prompt: string) => {
    setInputValue(prompt);
    handleSendMessage();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Toggle Button */}
      <Button
        id="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 gradient-secondary text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse-slow"
        data-testid="button-chat-toggle"
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </Button>

      {/* Chatbot Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-20 right-0 w-96 max-w-[90vw] glassmorphism rounded-2xl shadow-2xl border overflow-hidden"
          >
            {/* Chat Header */}
            <div className="gradient-secondary p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xl font-bold">CN AI Tutor</h4>
                  <p className="text-sm opacity-90">Ask doubts from any chapter or module</p>
                </div>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-24 bg-white/20 border-0 text-white">
                    <Languages size={16} />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Example Prompts */}
            {messages.length === 0 && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800 border-b">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Try asking:</p>
                <div className="space-y-2">
                  {examplePrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handlePromptClick(prompt)}
                      className="w-full text-left p-2 bg-white dark:bg-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-600 transition-colors"
                      data-testid={`button-example-prompt-${index}`}
                    >
                      "{prompt}"
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Messages */}
            <div className="h-64 overflow-y-auto p-4 bg-white dark:bg-slate-900">
              {messages.length === 0 ? (
                <div className="text-center text-slate-500 dark:text-slate-400 text-sm h-full flex flex-col items-center justify-center">
                  <Bot className="text-2xl mb-2 text-cyan-500" />
                  <p>Hi! I'm your CN AI Tutor. Ask me anything about Computer Networks!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-xl ${
                          message.sender === "user"
                            ? "gradient-secondary text-white"
                            : "glassmorphism text-slate-800 dark:text-white"
                        }`}
                      >
                        {message.sender === "bot" && (
                          <div className="flex items-center mb-1">
                            <Bot size={16} className="text-cyan-500 mr-1" />
                            <span className="text-xs text-slate-500 dark:text-slate-400">AI Tutor</span>
                          </div>
                        )}
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center space-x-2 mt-4">
                  <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                    <Bot size={16} className="text-white" />
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t bg-white dark:bg-slate-900">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask a question..."
                  className="flex-1 glassmorphism border-0"
                  data-testid="input-chat-message"
                />
                <Button 
                  onClick={handleSendMessage}
                  className="gradient-secondary text-white"
                  data-testid="button-send-message"
                >
                  <Send size={16} />
                </Button>
                <Button 
                  variant="outline"
                  className="glassmorphism opacity-50 cursor-not-allowed"
                  disabled
                  title="Coming Soon"
                  data-testid="button-voice-input"
                >
                  <Mic size={16} />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
