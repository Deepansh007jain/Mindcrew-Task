import { apiService, type SymptomAnalysisResponse } from '@/services/api';

/**
 * Analyze symptoms using the backend API
 * This replaces the local rule-based logic with server-side processing
 */
export async function analyzeSymptoms(symptoms: string[], notes?: string): Promise<{
  ruleBasedSuggestion: string;
  aiSuggestion: string;
  severityLevel: 'low' | 'moderate' | 'high' | 'emergency';
  id: string;
  createdAt: string;
}> {
  try {
    const response: SymptomAnalysisResponse = await apiService.analyzeSymptoms({
      symptoms,
      notes: notes || '',
    });

    if (!response.success) {
      throw new Error('Failed to analyze symptoms');
    }

    return {
      ruleBasedSuggestion: response.data.rule_based,
      aiSuggestion: response.data.ai_suggestion,
      severityLevel: response.data.severity_level,
      id: response.data.id,
      createdAt: response.data.created_at,
    };
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    throw new Error('Unable to analyze symptoms at this time. Please try again later.');
  }
}

/**
 * Get symptom analysis history from the backend
 */
export async function getSymptomHistory(limit = 10, offset = 0) {
  try {
    const response = await apiService.getSymptomHistory(limit, offset);
    return response.data;
  } catch (error) {
    console.error('Error fetching symptom history:', error);
    throw new Error('Unable to fetch symptom history at this time.');
  }
}

/**
 * Get common symptoms list from the backend
 */
export async function getCommonSymptoms() {
  try {
    const response = await apiService.getCommonSymptoms();
    return response.data.symptoms;
  } catch (error) {
    console.error('Error fetching common symptoms:', error);
    throw new Error('Unable to fetch common symptoms at this time.');
  }
}

/**
 * Delete a symptom log
 */
export async function deleteSymptomLog(id: string) {
  try {
    const response = await apiService.deleteSymptomLog(id);
    return response.success;
  } catch (error) {
    console.error('Error deleting symptom log:', error);
    throw new Error('Unable to delete symptom log at this time.');
  }
}

/**
 * Check if the backend API is available
 */
export async function checkApiHealth() {
  try {
    const response = await apiService.healthCheck();
    return response.success;
  } catch (error) {
    console.error('API health check failed:', error);
    return false;
  }
}

// Legacy functions for backward compatibility (deprecated)
/**
 * @deprecated Use analyzeSymptoms instead
 */
export function generateRuleBasedSuggestion(symptoms: string[]): string {
  console.warn('generateRuleBasedSuggestion is deprecated. Use analyzeSymptoms instead.');
  return 'Please use the new analyzeSymptoms function for server-side processing.';
}

/**
 * @deprecated Use analyzeSymptoms instead
 */
export async function getAIAnalysis(symptoms: string[], ruleBasedSuggestion: string): Promise<string> {
  console.warn('getAIAnalysis is deprecated. Use analyzeSymptoms instead.');
  try {
    const result = await analyzeSymptoms(symptoms);
    return result.aiSuggestion;
  } catch (error) {
    return 'Unable to get AI analysis at this time. Please try again later.';
  }
}