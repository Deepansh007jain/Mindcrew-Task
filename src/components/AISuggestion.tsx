import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface AISuggestionProps {
  aiResponse: string | null;
  isLoading: boolean;
  error?: string | null;
}

export default function AISuggestion({ aiResponse, isLoading, error }: AISuggestionProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (aiResponse && !isLoading) {
      setIsTyping(true);
      setDisplayedText('');
      
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < aiResponse.length) {
          setDisplayedText(aiResponse.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsTyping(false);
          clearInterval(interval);
        }
      }, 30);

      return () => clearInterval(interval);
    }
  }, [aiResponse, isLoading]);

  if (!isLoading && !aiResponse && !error) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="glass border border-white/20 shadow-glass backdrop-blur-md hover:shadow-glow transition-all duration-300">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-accent flex items-center gap-2">
              <motion.div
                animate={{ rotate: isLoading ? 360 : 0 }}
                transition={{ duration: 2, repeat: isLoading ? Infinity : 0, ease: "linear" }}
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
              AI Health Assistant
            </CardTitle>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Badge variant="outline" className="glass text-accent border-accent/50 animate-glow">
                Powered by AI
              </Badge>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <motion.div
              className="flex items-center justify-center py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center gap-3 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-sm">AI is analyzing your symptoms...</span>
                <div className="flex gap-1">
                  <motion.div
                    className="w-2 h-2 bg-primary rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-primary rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-primary rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              className="glass-dark border border-destructive/20 rounded-md p-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-sm text-destructive">
                Sorry, we couldn't get AI insights right now. Please try again later.
              </p>
              <p className="text-xs text-destructive/70 mt-1">
                Error: {error}
              </p>
            </motion.div>
          )}

          {aiResponse && (
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="glass-dark border border-accent/20 rounded-md p-4 backdrop-blur-sm">
                <h4 className="font-medium text-sm text-accent mb-2 flex items-center gap-2">
                  Enhanced AI Analysis:
                  {isTyping && (
                    <motion.div
                      className="w-2 h-4 bg-accent"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </h4>
                <div className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                  {displayedText}
                </div>
              </div>
              
              <motion.div
                className="text-xs text-muted-foreground glass-dark p-3 rounded border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <strong>Disclaimer:</strong> This information is for general guidance only and should not replace professional medical advice. 
                Always consult with a healthcare provider for proper diagnosis and treatment.
              </motion.div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}