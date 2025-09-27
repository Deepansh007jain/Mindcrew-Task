import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { getCommonSymptoms } from '@/utils/symptomLogic';

interface SymptomInputProps {
  onSubmit: (symptoms: string[], notes?: string) => void;
  isLoading?: boolean;
}

export default function SymptomInput({ onSubmit, isLoading = false }: SymptomInputProps) {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState('');
  const [notes, setNotes] = useState('');
  const [commonSymptoms, setCommonSymptoms] = useState<string[]>([]);
  const [loadingSymptoms, setLoadingSymptoms] = useState(true);

  // Load common symptoms from backend
  useEffect(() => {
    const loadCommonSymptoms = async () => {
      try {
        setLoadingSymptoms(true);
        const symptoms = await getCommonSymptoms();
        setCommonSymptoms(symptoms);
      } catch (error) {
        console.error('Failed to load common symptoms:', error);
        // Fallback to hardcoded symptoms
        setCommonSymptoms([
          'fever', 'cough', 'headache', 'sore throat', 'runny nose',
          'fatigue', 'body aches', 'nausea', 'dizziness', 'rash',
          'difficulty breathing', 'chest pain'
        ]);
      } finally {
        setLoadingSymptoms(false);
      }
    };

    loadCommonSymptoms();
  }, []);

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSubmit = () => {
    const allSymptoms = [...selectedSymptoms];
    
    if (customSymptoms.trim()) {
      const customSymptomsArray = customSymptoms
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);
      allSymptoms.push(...customSymptomsArray);
    }

    if (allSymptoms.length > 0) {
      onSubmit(allSymptoms, notes.trim() || undefined);
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="text-primary">Tell us your symptoms</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="text-base font-medium mb-4 block">
            Select common symptoms:
          </Label>
          {loadingSymptoms ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {commonSymptoms.map((symptom) => (
                <div key={symptom} className="flex items-center space-x-2">
                  <Checkbox
                    id={symptom}
                    checked={selectedSymptoms.includes(symptom)}
                    onCheckedChange={() => handleSymptomToggle(symptom)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label 
                    htmlFor={symptom} 
                    className="text-sm font-normal cursor-pointer hover:text-primary transition-colors capitalize"
                  >
                    {symptom}
                  </Label>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="custom-symptoms" className="text-base font-medium mb-2 block">
            Additional symptoms (optional):
          </Label>
          <Textarea
            id="custom-symptoms"
            placeholder="Describe any other symptoms you're experiencing..."
            value={customSymptoms}
            onChange={(e) => setCustomSymptoms(e.target.value)}
            className="min-h-[80px] resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Separate multiple symptoms with commas
          </p>
        </div>

        <div>
          <Label htmlFor="notes" className="text-base font-medium mb-2 block">
            Additional notes (optional):
          </Label>
          <Textarea
            id="notes"
            placeholder="Any additional context about your symptoms, when they started, triggers, etc..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[80px] resize-none"
          />
        </div>

        <Button 
          onClick={handleSubmit}
          disabled={selectedSymptoms.length === 0 && !customSymptoms.trim() || isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-medical"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Symptoms'}
        </Button>
      </CardContent>
    </Card>
  );
}