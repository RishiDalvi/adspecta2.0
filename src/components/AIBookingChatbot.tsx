import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Send,
  MessageCircle,
  Loader,
  Sparkles,
  X,
  Eye,
  Star,
  MapPin,
  TrendingUp,
  Phone,
} from 'lucide-react';
import {
  callGroqAPI,
  ChatMessage,
  extractCriteria,
  getAdSpaceRecommendations,
} from '@/integrations/groq/chatbot';
import { AdSpace } from '@/data/puneAdSpaces';

interface AIBookingChatbotProps {
  onRecommendationSelect?: (space: AdSpace) => void;
}

export const AIBookingChatbot = ({ onRecommendationSelect }: AIBookingChatbotProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<AdSpace[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initialMessage: ChatMessage = {
        role: 'assistant',
        content:
          "Hello! 👋 Welcome to AdSpecta's AI Booking Assistant. I'm here to help you find the perfect ad spaces for your campaign.\n\nTo get started, could you tell me: What's the main goal of your advertising campaign? (e.g., maximize reach, build brand awareness, target a specific audience, local promotion, etc.)",
      };
      setMessages([initialMessage]);
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      role: 'user',
      content: inputValue,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Check if user is asking for recommendations
      const isAskingForRecommendations =
        inputValue.toLowerCase().includes('recommend') ||
        inputValue.toLowerCase().includes('suggest') ||
        inputValue.toLowerCase().includes('show') ||
        inputValue.toLowerCase().includes('spaces') ||
        inputValue.toLowerCase().includes('options') ||
        /\d+/.test(inputValue); // Also detect if user mentioned a number (likely budget)

      // Call API with better error handling
      let aiResponse: string;
      try {
        aiResponse = await callGroqAPI([...messages, userMessage], isAskingForRecommendations);
      } catch (apiError) {
        console.error('API Error:', apiError);
        // Fallback will be handled by callGroqAPI now
        aiResponse = await callGroqAPI([...messages, userMessage], isAskingForRecommendations);
      }

      // Add AI response
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: aiResponse,
      };

      setMessages(prev => [...prev, assistantMessage]);

      // If asking for recommendations, fetch them
      if (isAskingForRecommendations) {
        const criteria = extractCriteria([...messages, userMessage, assistantMessage]);
        const spaces = getAdSpaceRecommendations(criteria);
        setRecommendations(spaces);
        setShowRecommendations(true);
      }
    } catch (error) {
      console.error('Chatbot Error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content:
          '😊 I apologize for the confusion. Let me ask you some questions to understand your needs better.\n\nWhat\'s your approximate budget for advertising? (e.g., ₹5000, ₹50,000, etc.)',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Floating Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle size={24} />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{ scale: [1, 1.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ opacity: 0.5 }}
          />
        </motion.button>
      )}

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-full md:w-[450px] h-[600px] z-50 flex flex-col"
          >
            <Card className="glass-effect h-full flex flex-col border border-primary/20 bg-gradient-to-b from-background/95 to-background/85 shadow-2xl">
              {/* Header */}
              <CardHeader className="border-b border-border/50 pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                      <Sparkles size={20} className="text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-base">AI Booking Assistant</CardTitle>
                      <p className="text-xs text-muted-foreground">Powered by Groq</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setIsOpen(false);
                      setShowRecommendations(false);
                    }}
                  >
                    <X size={20} />
                  </Button>
                </div>
              </CardHeader>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence mode="popLayout">
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          msg.role === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-secondary/20 text-foreground rounded-bl-none'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </motion.div>
                  ))}

                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-secondary/20 px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
                        <Loader size={16} className="animate-spin" />
                        <span className="text-sm text-muted-foreground">Thinking...</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div ref={messagesEndRef} />
              </div>

              {/* Recommendations Display */}
              <AnimatePresence>
                {showRecommendations && recommendations.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-border/50 p-3 max-h-48 overflow-y-auto bg-secondary/5"
                  >
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Top Recommendations:</p>
                    <div className="space-y-2">
                      {recommendations.slice(0, 3).map(space => (
                        <motion.div
                          key={space.id}
                          whileHover={{ scale: 1.02 }}
                          className="bg-background/50 p-2 rounded cursor-pointer border border-border/30 hover:border-primary/50 transition-all"
                          onClick={() => onRecommendationSelect?.(space)}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <div className="flex-1">
                              <p className="text-xs font-semibold line-clamp-1">{space.title}</p>
                              <p className="text-xs text-muted-foreground">{space.location}</p>
                              <div className="flex gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  ₹{space.price.toLocaleString()}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {space.type}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-1 text-xs">
                                <Star size={12} fill="currentColor" className="text-yellow-500" />
                                <span>{space.rating}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="w-full mt-2 text-xs"
                      onClick={() => setShowRecommendations(false)}
                    >
                      View More
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Input Area */}
              <div className="border-t border-border/50 p-3 bg-background/50">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                    className="bg-background border-border/50"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputValue.trim()}
                    size="icon"
                  >
                    <Send size={18} />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  💡 Tip: Ask for recommendations, discuss budget, audience, or goals
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
