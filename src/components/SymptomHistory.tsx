import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { getSymptomHistory, deleteSymptomLog } from '@/utils/symptomLogic';
import { useToast } from '@/hooks/use-toast';

interface SymptomLog {
  id: string;
  symptoms: string[];
  notes: string | null;
  rule_based_suggestion: string;
  ai_suggestion: string;
  created_at: string;
  updated_at: string;
}

interface SymptomHistoryProps {
  onSelectLog?: (log: SymptomLog) => void;
  refreshTrigger?: number;
}

export default function SymptomHistory({ onSelectLog, refreshTrigger }: SymptomHistoryProps) {
  const [logs, setLogs] = useState<SymptomLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { toast } = useToast();

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSymptomHistory(20, 0);
      setLogs(data.logs);
    } catch (err) {
      setError('Failed to load symptom history');
      console.error('Error loading history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteSymptomLog(id);
      setLogs(logs.filter(log => log.id !== id));
      toast({
        title: "Deleted",
        description: "Symptom log deleted successfully.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete symptom log.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSeverityColor = (suggestion: string) => {
    const lowerSuggestion = suggestion.toLowerCase();
    if (lowerSuggestion.includes('emergency') || lowerSuggestion.includes('immediate')) {
      return 'destructive';
    } else if (lowerSuggestion.includes('medical attention') || lowerSuggestion.includes('doctor')) {
      return 'warning';
    }
    return 'secondary';
  };

  // Load history on component mount and when refreshTrigger changes
  React.useEffect(() => {
    loadHistory();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <Card className="glass border-white/20 shadow-glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Symptom History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="glass border-white/20 shadow-glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Symptom History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={loadHistory} variant="outline">
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (logs.length === 0) {
    return (
      <Card className="glass border-white/20 shadow-glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Symptom History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">No symptom analyses yet.</p>
            <p className="text-sm text-muted-foreground mt-2">
              Start by analyzing your symptoms above.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass border-white/20 shadow-glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Symptom History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <AnimatePresence>
            {logs.map((log, index) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark p-4 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {formatDate(log.created_at)}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(log.id)}
                    disabled={deletingId === log.id}
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                  >
                    {deletingId === log.id ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-2">Symptoms:</h4>
                    <div className="flex flex-wrap gap-1">
                      {log.symptoms.map((symptom, idx) => (
                        <Badge
                          key={idx}
                          variant={getSeverityColor(log.rule_based_suggestion)}
                          className="text-xs"
                        >
                          {symptom}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {log.notes && (
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">Notes:</h4>
                      <p className="text-sm text-muted-foreground">{log.notes}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-2">Suggestion:</h4>
                    <p className="text-sm leading-relaxed line-clamp-3">
                      {log.rule_based_suggestion}
                    </p>
                  </div>

                  {onSelectLog && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onSelectLog(log)}
                      className="w-full"
                    >
                      View Details
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
