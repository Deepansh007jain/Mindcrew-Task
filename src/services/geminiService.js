/**
 * Gemini API integration service
 * Handles communication with Google's Gemini AI for enhanced symptom analysis
 */

const axios = require('axios');

class GeminiService {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.apiUrl = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
    
    if (!this.apiKey) {
      console.warn('Warning: GEMINI_API_KEY not found in environment variables. AI suggestions will be disabled.');
    }
  }

  /**
   * Generate AI-powered suggestion based on symptoms and rule-based analysis
   * @param {Array} symptoms - Array of symptom strings
   * @param {string} ruleBasedSuggestion - Initial rule-based suggestion
   * @param {string} notes - Additional notes from user
   * @returns {Promise<string>} AI-generated suggestion
   */
  async generateSuggestion(symptoms, ruleBasedSuggestion, notes = '') {
    if (!this.apiKey) {
      return "AI suggestions are currently unavailable. Please consult the rule-based suggestion above.";
    }

    try {
      const prompt = this.buildPrompt(symptoms, ruleBasedSuggestion, notes);
      
      const response = await axios.post(this.apiUrl, {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      }, {
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': this.apiKey
        },
        timeout: 10000 // 10 second timeout
      });

      if (response.data && response.data.candidates && response.data.candidates[0]) {
        return response.data.candidates[0].content.parts[0].text;
      } else {
        throw new Error('Invalid response format from Gemini API');
      }

    } catch (error) {
      console.error('Gemini API Error:', error.message);
      
      if (error.response) {
        console.error('API Response Status:', error.response.status);
        console.error('API Response Data:', error.response.data);
      }
      
      // Return fallback response
      return this.getFallbackResponse(symptoms, ruleBasedSuggestion);
    }
  }

  /**
   * Build the prompt for Gemini API
   * @param {Array} symptoms - Array of symptom strings
   * @param {string} ruleBasedSuggestion - Initial rule-based suggestion
   * @param {string} notes - Additional notes from user
   * @returns {string} Formatted prompt
   */
  buildPrompt(symptoms, ruleBasedSuggestion, notes) {
    const symptomsText = Array.isArray(symptoms) ? symptoms.join(', ') : symptoms;
    
    return `You are a helpful health assistant app. Your role is to provide general wellness guidance and suggestions based on user-reported symptoms.

IMPORTANT GUIDELINES:
- You are NOT a doctor and cannot provide medical diagnoses
- Provide general wellness advice and guidance only
- Always encourage users to consult healthcare professionals for serious or persistent symptoms
- Be empathetic, clear, and easy to understand
- Focus on practical next steps and self-care measures
- If symptoms seem serious, strongly recommend medical consultation

User's reported symptoms: ${symptomsText}
${notes ? `Additional notes: ${notes}` : ''}

Initial rule-based analysis: ${ruleBasedSuggestion}

Please provide a user-friendly response that:
1. Acknowledges the user's symptoms
2. Builds upon the initial analysis with additional helpful context
3. Provides practical self-care suggestions when appropriate
4. Clearly indicates when professional medical advice should be sought
5. Maintains a supportive and reassuring tone

Keep your response concise but comprehensive (2-3 paragraphs maximum).`;
  }

  /**
   * Get fallback response when Gemini API is unavailable
   * @param {Array} symptoms - Array of symptom strings
   * @param {string} ruleBasedSuggestion - Initial rule-based suggestion
   * @returns {string} Fallback response
   */
  getFallbackResponse(symptoms, ruleBasedSuggestion) {
    return `Based on your symptoms (${Array.isArray(symptoms) ? symptoms.join(', ') : symptoms}), the initial analysis suggests: ${ruleBasedSuggestion}

For more detailed guidance, please consult with a healthcare professional. This app provides general wellness information only and cannot replace professional medical advice.`;
  }

  /**
   * Check if Gemini API is available
   * @returns {boolean} True if API key is configured
   */
  isAvailable() {
    return !!this.apiKey;
  }
}

module.exports = new GeminiService();
