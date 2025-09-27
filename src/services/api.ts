/**
 * API service for communicating with the Symptom Helper backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface SymptomAnalysisRequest {
  symptoms: string[];
  notes?: string;
}

export interface SymptomAnalysisResponse {
  success: boolean;
  data: {
    id: string;
    rule_based: string;
    ai_suggestion: string;
    severity_level: 'low' | 'moderate' | 'high' | 'emergency';
    created_at: string;
  };
}

export interface SymptomHistoryResponse {
  success: boolean;
  data: {
    logs: Array<{
      id: string;
      symptoms: string[];
      notes: string | null;
      rule_based_suggestion: string;
      ai_suggestion: string;
      created_at: string;
      updated_at: string;
    }>;
    pagination: {
      total: number;
      limit: number;
      offset: number;
      has_more: boolean;
    };
  };
}

export interface CommonSymptomsResponse {
  success: boolean;
  data: {
    symptoms: string[];
    total: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  error?: string;
  errors?: Array<{
    msg: string;
    param: string;
    location: string;
  }>;
}

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    const response = await fetch(url, { ...defaultOptions, ...options });

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({
        success: false,
        message: `HTTP ${response.status}: ${response.statusText}`,
      }));
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Analyze symptoms and get both rule-based and AI suggestions
   */
  async analyzeSymptoms(data: SymptomAnalysisRequest): Promise<SymptomAnalysisResponse> {
    return this.request<SymptomAnalysisResponse>('/api/symptoms', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * Get symptom analysis history
   */
  async getSymptomHistory(limit = 10, offset = 0): Promise<SymptomHistoryResponse> {
    return this.request<SymptomHistoryResponse>(
      `/api/symptoms/history?limit=${limit}&offset=${offset}`
    );
  }

  /**
   * Get common symptoms list
   */
  async getCommonSymptoms(): Promise<CommonSymptomsResponse> {
    return this.request<CommonSymptomsResponse>('/api/symptoms/common');
  }

  /**
   * Get a specific symptom log by ID
   */
  async getSymptomLog(id: string): Promise<SymptomAnalysisResponse> {
    return this.request<SymptomAnalysisResponse>(`/api/symptoms/${id}`);
  }

  /**
   * Delete a specific symptom log by ID
   */
  async deleteSymptomLog(id: string): Promise<{ success: boolean; message: string }> {
    return this.request<{ success: boolean; message: string }>(`/api/symptoms/${id}`, {
      method: 'DELETE',
    });
  }

  /**
   * Check if the API is healthy
   */
  async healthCheck(): Promise<{ success: boolean; message: string; services?: any }> {
    return this.request<{ success: boolean; message: string; services?: any }>('/api/health');
  }
}

export const apiService = new ApiService();
export default apiService;
