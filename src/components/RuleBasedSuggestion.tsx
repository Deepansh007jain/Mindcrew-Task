import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

interface RuleBasedSuggestionProps {
  symptoms: string[];
  suggestion: string;
  severityLevel?: 'low' | 'moderate' | 'high' | 'emergency';
}

export default function RuleBasedSuggestion({ symptoms, suggestion, severityLevel }: RuleBasedSuggestionProps) {
  // Use backend severity level if provided, otherwise calculate locally
  const getSeverityLevel = (symptoms: string[]) => {
    if (severityLevel) {
      // Map backend severity levels to component levels
      switch (severityLevel) {
        case 'emergency':
        case 'high':
          return 'high';
        case 'moderate':
          return 'medium';
        case 'low':
        default:
          return 'low';
      }
    }

    // Fallback to local calculation
    const severeCombos = [
      ['fever', 'difficulty breathing'],
      ['chest pain', 'difficulty breathing'],
      ['fever', 'rash'],
      ['severe headache', 'rash']
    ];

    const symptomsLower = symptoms.map(s => s.toLowerCase());
    
    for (const combo of severeCombos) {
      if (combo.every(symptom => symptomsLower.some(s => s.includes(symptom)))) {
        return 'high';
      }
    }

    const moderateSymptoms = ['fever', 'chest pain', 'difficulty breathing', 'severe'];
    if (symptomsLower.some(s => moderateSymptoms.some(mod => s.includes(mod)))) {
      return 'medium';
    }

    return 'low';
  };

  const severity = getSeverityLevel(symptoms);
  const severityConfig = {
    high: { color: 'destructive', icon: AlertCircle, label: 'Seek medical attention' },
    medium: { color: 'warning', icon: Activity, label: 'Monitor closely' },
    low: { color: 'success', icon: Activity, label: 'Self-care recommended' }
  };

  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.01 }}
    >
      <Card className="glass border border-white/20 shadow-glass backdrop-blur-md hover:shadow-glow transition-all duration-300">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-primary flex items-center gap-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <Icon className="h-5 w-5" />
              </motion.div>
              Initial Assessment
            </CardTitle>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Badge variant={config.color as any} className="capitalize glass border-white/20 animate-glow">
                {config.label}
              </Badge>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="font-medium text-sm text-muted-foreground mb-3">Your symptoms:</h4>
              <div className="flex flex-wrap gap-2">
                {symptoms.map((symptom, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Badge variant="secondary" className="text-xs glass border-white/20">
                      {symptom}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h4 className="font-medium text-sm text-muted-foreground mb-3">Suggestion:</h4>
              <div className="glass-dark p-4 rounded-md border border-white/10">
                <p className="text-sm leading-relaxed">
                  {suggestion}
                </p>
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}