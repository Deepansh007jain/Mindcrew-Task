/**
 * Symptom controller
 * Handles symptom analysis requests and responses
 */

const ruleBasedEngine = require('../services/ruleBasedEngine');
const geminiService = require('../services/geminiService');
const databaseService = require('../services/databaseService');
const { validationResult } = require('express-validator');

class SymptomController {
  /**
   * Analyze symptoms and return both rule-based and AI suggestions
   * POST /api/symptoms
   */
  async analyzeSymptoms(req, res) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Invalid request data',
          errors: errors.array()
        });
      }

      const { symptoms, notes } = req.body;

      // Generate rule-based suggestion
      const ruleBasedSuggestion = ruleBasedEngine.analyzeSymptoms(symptoms, notes);
      
      // Generate AI suggestion
      const aiSuggestion = await geminiService.generateSuggestion(
        symptoms, 
        ruleBasedSuggestion, 
        notes
      );

      // Save to database
      const savedLog = await databaseService.createSymptomLog({
        symptoms,
        notes,
        ruleBasedSuggestion,
        aiSuggestion
      });

      // Return response
      res.status(200).json({
        success: true,
        data: {
          id: savedLog.id,
          rule_based: ruleBasedSuggestion,
          ai_suggestion: aiSuggestion,
          severity_level: ruleBasedEngine.getSeverityLevel(symptoms),
          created_at: savedLog.createdAt
        }
      });

    } catch (error) {
      console.error('Symptom Analysis Error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error during symptom analysis',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  }

  /**
   * Get symptom analysis history
   * GET /api/history
   */
  async getHistory(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const offset = parseInt(req.query.offset) || 0;

      // Validate pagination parameters
      if (limit < 1 || limit > 100) {
        return res.status(400).json({
          success: false,
          message: 'Limit must be between 1 and 100'
        });
      }

      if (offset < 0) {
        return res.status(400).json({
          success: false,
          message: 'Offset must be non-negative'
        });
      }

      const [logs, totalCount] = await Promise.all([
        databaseService.getSymptomHistory(limit, offset),
        databaseService.getSymptomLogCount()
      ]);

      res.status(200).json({
        success: true,
        data: {
          logs: logs.map(log => ({
            id: log.id,
            symptoms: log.symptoms,
            notes: log.notes,
            rule_based_suggestion: log.ruleBasedSuggestion,
            ai_suggestion: log.aiSuggestion,
            created_at: log.createdAt,
            updated_at: log.updatedAt
          })),
          pagination: {
            total: totalCount,
            limit,
            offset,
            has_more: offset + limit < totalCount
          }
        }
      });

    } catch (error) {
      console.error('History Retrieval Error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while retrieving history',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  }

  /**
   * Get common symptoms list
   * GET /api/symptoms/common
   */
  async getCommonSymptoms(req, res) {
    try {
      const commonSymptoms = [
        'fever',
        'cough',
        'headache',
        'fatigue',
        'nausea',
        'dizziness',
        'sore throat',
        'runny nose',
        'muscle aches',
        'chest pain',
        'abdominal pain',
        'back pain',
        'joint pain',
        'rash',
        'shortness of breath',
        'difficulty breathing',
        'vomiting',
        'diarrhea',
        'constipation',
        'insomnia',
        'anxiety',
        'depression',
        'memory problems',
        'vision problems',
        'hearing problems',
        'numbness',
        'tingling',
        'swelling',
        'weight loss',
        'weight gain',
        'loss of appetite',
        'excessive thirst',
        'frequent urination',
        'night sweats',
        'chills',
        'hot flashes',
        'mood changes',
        'irritability',
        'confusion',
        'seizures'
      ];

      res.status(200).json({
        success: true,
        data: {
          symptoms: commonSymptoms.sort(),
          total: commonSymptoms.length
        }
      });

    } catch (error) {
      console.error('Common Symptoms Error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while retrieving common symptoms',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  }

  /**
   * Get a specific symptom log by ID
   * GET /api/symptoms/:id
   */
  async getSymptomLog(req, res) {
    try {
      const { id } = req.params;

      const log = await databaseService.getSymptomLogById(id);

      if (!log) {
        return res.status(404).json({
          success: false,
          message: 'Symptom log not found'
        });
      }

      res.status(200).json({
        success: true,
        data: {
          id: log.id,
          symptoms: log.symptoms,
          notes: log.notes,
          rule_based_suggestion: log.ruleBasedSuggestion,
          ai_suggestion: log.aiSuggestion,
          created_at: log.createdAt,
          updated_at: log.updatedAt
        }
      });

    } catch (error) {
      console.error('Get Symptom Log Error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while retrieving symptom log',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  }

  /**
   * Delete a specific symptom log by ID
   * DELETE /api/symptoms/:id
   */
  async deleteSymptomLog(req, res) {
    try {
      const { id } = req.params;

      const log = await databaseService.getSymptomLogById(id);

      if (!log) {
        return res.status(404).json({
          success: false,
          message: 'Symptom log not found'
        });
      }

      await databaseService.deleteSymptomLog(id);

      res.status(200).json({
        success: true,
        message: 'Symptom log deleted successfully'
      });

    } catch (error) {
      console.error('Delete Symptom Log Error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error while deleting symptom log',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    }
  }
}

module.exports = new SymptomController();
