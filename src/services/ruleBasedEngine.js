/**
 * Rule-based reasoning engine for symptom analysis
 * Provides initial suggestions based on symptom combinations
 */

class RuleBasedEngine {
  constructor() {
    this.rules = [
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'fever') && this.hasSymptom(symptoms, 'cough'),
        suggestion: "Possible flu or respiratory infection. Rest, stay hydrated, and monitor your temperature. Consider consulting a doctor if symptoms worsen or persist for more than a few days."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'fever') && this.hasSymptom(symptoms, 'rash'),
        suggestion: "Possible infection or allergic reaction. This combination requires medical attention. Please consult a doctor as soon as possible."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'headache') && this.hasSymptom(symptoms, 'dizziness'),
        suggestion: "Take rest and avoid sudden movements. If symptoms persist or worsen, seek medical advice. This could indicate various conditions that require professional evaluation."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'chest pain') || this.hasSymptom(symptoms, 'chest tightness'),
        suggestion: "Chest pain requires immediate medical attention. Please contact emergency services or visit the nearest emergency room immediately."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'difficulty breathing') || this.hasSymptom(symptoms, 'shortness of breath'),
        suggestion: "Difficulty breathing is a serious symptom. Seek immediate medical attention or call emergency services."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'severe headache') || this.hasSymptom(symptoms, 'migraine'),
        suggestion: "Severe headache may require medical evaluation. Rest in a dark, quiet room and consider consulting a doctor if pain is severe or unusual."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'nausea') && this.hasSymptom(symptoms, 'vomiting'),
        suggestion: "Stay hydrated with small sips of water or clear fluids. Rest and avoid solid foods initially. If vomiting persists or you can't keep fluids down, seek medical help."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'fever') && this.hasSymptom(symptoms, 'sore throat'),
        suggestion: "Possible throat infection or strep throat. Gargle with warm salt water, stay hydrated, and consider consulting a doctor for proper diagnosis and treatment."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'fatigue') && this.hasSymptom(symptoms, 'muscle aches'),
        suggestion: "General fatigue with muscle aches could indicate various conditions. Ensure adequate rest, hydration, and nutrition. If symptoms persist, consider medical evaluation."
      },
      {
        condition: (symptoms) => this.hasSymptom(symptoms, 'abdominal pain') && this.hasSymptom(symptoms, 'nausea'),
        suggestion: "Abdominal pain with nausea should be monitored closely. Avoid solid foods initially and stay hydrated. If pain is severe or persistent, seek medical attention."
      }
    ];
  }

  /**
   * Check if a specific symptom exists in the symptoms array (case-insensitive)
   * @param {Array} symptoms - Array of symptom strings
   * @param {string} targetSymptom - Symptom to search for
   * @returns {boolean}
   */
  hasSymptom(symptoms, targetSymptom) {
    if (!Array.isArray(symptoms)) return false;
    return symptoms.some(symptom => 
      symptom.toLowerCase().includes(targetSymptom.toLowerCase())
    );
  }

  /**
   * Analyze symptoms and return rule-based suggestion
   * @param {Array} symptoms - Array of symptom strings
   * @param {string} notes - Additional notes from user
   * @returns {string} Rule-based suggestion
   */
  analyzeSymptoms(symptoms, notes = '') {
    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return "Please provide specific symptoms for analysis.";
    }

    // Check each rule in order
    for (const rule of this.rules) {
      if (rule.condition(symptoms)) {
        return rule.suggestion;
      }
    }

    // Default suggestion if no specific rules match
    const symptomCount = symptoms.length;
    if (symptomCount === 1) {
      return `You're experiencing ${symptoms[0]}. Monitor this symptom and consider consulting a healthcare provider if it worsens or persists.`;
    } else {
      return `You're experiencing multiple symptoms: ${symptoms.join(', ')}. Monitor these symptoms closely. If they worsen or persist, or if you develop new symptoms, please seek medical advice.`;
    }
  }

  /**
   * Get severity level based on symptoms
   * @param {Array} symptoms - Array of symptom strings
   * @returns {string} Severity level: 'low', 'moderate', 'high', 'emergency'
   */
  getSeverityLevel(symptoms) {
    const emergencySymptoms = ['chest pain', 'chest tightness', 'difficulty breathing', 'shortness of breath', 'severe bleeding'];
    const highSeveritySymptoms = ['fever', 'severe headache', 'rash', 'vomiting', 'severe pain'];
    
    if (symptoms.some(symptom => 
      emergencySymptoms.some(emergency => 
        symptom.toLowerCase().includes(emergency)
      )
    )) {
      return 'emergency';
    }
    
    if (symptoms.some(symptom => 
      highSeveritySymptoms.some(high => 
        symptom.toLowerCase().includes(high)
      )
    )) {
      return 'high';
    }
    
    if (symptoms.length >= 3) {
      return 'moderate';
    }
    
    return 'low';
  }
}

module.exports = new RuleBasedEngine();
