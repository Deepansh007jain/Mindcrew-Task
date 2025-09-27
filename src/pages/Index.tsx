import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope } from 'lucide-react';
import SymptomInput from '@/components/SymptomInput';
import RuleBasedSuggestion from '@/components/RuleBasedSuggestion';
import AISuggestion from '@/components/AISuggestion';
import SymptomHistory from '@/components/SymptomHistory';  
import { ParticleBackground } from '@/components/ParticleBackground';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { analyzeSymptoms, checkApiHealth } from '@/utils/symptomLogic';
import { useToast } from '@/hooks/use-toast';
import medicalIcon from '@/assets/medical-icon.png';

const Index = () => {
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [ruleBasedSuggestion, setRuleBasedSuggestion] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [severityLevel, setSeverityLevel] = useState<'low' | 'moderate' | 'high' | 'emergency'>('low');
  const [analysisId, setAnalysisId] = useState<string>('');
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(0);
  const { toast } = useToast();

  const handleSymptomSubmit = async (submittedSymptoms: string[], notes?: string) => {
    try {
      setSymptoms(submittedSymptoms);
      setIsAnalyzing(true);
      setHasSubmitted(true);
      setAiResponse(null);
      setAiError(null);

      toast({
        title: "Analysis started",
        description: "Generating your personalized health guidance...",
      });

      // Use backend API for analysis
      const result = await analyzeSymptoms(submittedSymptoms, notes);
      
      setRuleBasedSuggestion(result.ruleBasedSuggestion);
      setAiResponse(result.aiSuggestion);
      setSeverityLevel(result.severityLevel);
      setAnalysisId(result.id);

      // Refresh history
      setHistoryRefreshTrigger(prev => prev + 1);

      toast({
        title: "Analysis complete",
        description: "Your personalized health guidance is ready.",
      });
    } catch (error) {
      console.error('Error processing symptoms:', error);
      setAiError('Unable to analyze symptoms at this time. Please check if the backend server is running and try again.');
      toast({
        variant: "destructive",
        title: "Error",
        description: "There was a problem analyzing your symptoms. Please try again.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNewAnalysis = () => {
    setSymptoms([]);
    setRuleBasedSuggestion('');
    setAiResponse(null);
    setHasSubmitted(false);
    setAiError(null);
    setSeverityLevel('low');
    setAnalysisId('');
  };

  // Check API health on component mount
  React.useEffect(() => {
    const checkHealth = async () => {
      try {
        const isHealthy = await checkApiHealth();
        setApiConnected(isHealthy);
        if (!isHealthy) {
          toast({
            variant: "destructive",
            title: "Backend Unavailable",
            description: "The backend server is not running. Please start the server to use all features.",
          });
        }
      } catch (error) {
        setApiConnected(false);
        toast({
          variant: "destructive",
          title: "Backend Unavailable",
          description: "Cannot connect to the backend server. Please start the server to use all features.",
        });
      }
    };

    checkHealth();
  }, [toast]);

  return (
    <ThemeProvider defaultTheme="system" storageKey="symptom-helper-theme">
      <div className="min-h-screen bg-gradient-background relative overflow-hidden">
        <ParticleBackground />
        
        {/* Fixed Header */}
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-md border-b border-white/20"
        >
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className="bg-gradient-hero p-2 rounded-full shadow-glow"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                <Stethoscope className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">
                  Symptom Helper
                </h1>
                {apiConnected !== null && (
                  <div className="flex items-center gap-2 text-xs">
                    <div className={`w-2 h-2 rounded-full ${apiConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className={apiConnected ? 'text-green-600' : 'text-red-600'}>
                      {apiConnected ? 'Backend Connected' : 'Backend Offline'}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <ThemeToggle />
          </div>
        </motion.header>

        <div className="container mx-auto px-4 py-8 max-w-4xl pt-24">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <motion.div
              className="flex items-center justify-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-gradient-hero p-6 rounded-full shadow-medical mr-4 float">
                <Stethoscope className="h-12 w-12 text-white" />
              </div>
              <div>
                <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                  Symptom Helper
                </h2>
                <div className="w-32 h-1 bg-gradient-hero rounded-full mx-auto animate-glow"></div>
              </div>
            </motion.div>
            
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Get personalized health guidance based on your symptoms. Our AI-powered assistant provides 
              general wellness advice to help you make informed decisions about your health.
            </motion.p>
            
            <motion.div
              className="glass rounded-xl p-6 border border-white/20 shadow-glass max-w-xl mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-center mb-3">
                <motion.img 
                  src={medicalIcon} 
                  alt="Medical guidance" 
                  className="h-12 w-12 rounded-full"
                  whileHover={{ rotate: 5 }}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                <strong className="text-destructive">Important:</strong> This tool provides general guidance only and should never 
                replace professional medical advice, diagnosis, or treatment.
              </p>
            </motion.div>
          </motion.section>

          <div className="space-y-8">
            {/* Symptom Input Section */}
            <motion.section
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <SymptomInput 
                onSubmit={handleSymptomSubmit} 
                isLoading={isAnalyzing}
              />
            </motion.section>

            {/* Results Section */}
            <AnimatePresence>
              {hasSubmitted && (
                <motion.section
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Rule-based suggestion */}
                  {ruleBasedSuggestion && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <RuleBasedSuggestion 
                        symptoms={symptoms}
                        suggestion={ruleBasedSuggestion}
                        severityLevel={severityLevel}
                      />
                    </motion.div>
                  )}

                  {/* AI suggestion */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <AISuggestion 
                      aiResponse={aiResponse}
                      isLoading={isAnalyzing}
                      error={aiError}
                    />
                  </motion.div>

                  {/* Action Buttons */}
                  {!isAnalyzing && (
                    <motion.div
                      className="text-center pt-4 space-x-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                    >
                      <motion.button
                        onClick={handleNewAnalysis}
                        className="text-primary hover:text-primary/80 text-sm font-medium underline underline-offset-4 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Start New Analysis
                      </motion.button>
                      <motion.button
                        onClick={() => setShowHistory(!showHistory)}
                        className="text-muted-foreground hover:text-foreground text-sm font-medium underline underline-offset-4 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {showHistory ? 'Hide History' : 'View History'}
                      </motion.button>
                    </motion.div>
                  )}
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* History Section */}
          <AnimatePresence>
            {showHistory && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="mt-8"
              >
                <SymptomHistory refreshTrigger={historyRefreshTrigger} />
              </motion.section>
            )}
          </AnimatePresence>

          {/* Footer */}
          <motion.footer
            className="mt-16 pt-8 border-t border-border/50 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <div className="glass rounded-xl p-6 max-w-3xl mx-auto border border-white/20 shadow-glass">
              <h3 className="font-semibold text-foreground mb-4 gradient-text text-lg">
                When to Seek Immediate Medical Attention
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <ul className="space-y-2 text-left">
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Difficulty breathing or shortness of breath
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Chest pain or pressure
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Severe allergic reactions
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Loss of consciousness
                    </li>
                  </ul>
                </div>
                <div>
                  <ul className="space-y-2 text-left">
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      High fever (103°F/39.4°C or higher)
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Severe injuries or bleeding
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Sudden severe headache
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-destructive rounded-full"></div>
                      Signs of stroke
                    </li>
                  </ul>
                </div>
              </div>
              <p className="text-xs mt-4 text-muted-foreground">
                In case of emergency, call your local emergency number immediately.
              </p>
            </div>
          </motion.footer>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Index;