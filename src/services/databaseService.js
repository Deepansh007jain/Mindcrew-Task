/**
 * Database service using Prisma
 * Handles all database operations for symptom logs
 */

const { PrismaClient } = require('@prisma/client');

class DatabaseService {
  constructor() {
    this.prisma = new PrismaClient();
  }

  /**
   * Create a new symptom log entry
   * @param {Object} data - Symptom log data
   * @param {Array} data.symptoms - Array of symptoms
   * @param {string} data.notes - Additional notes
   * @param {string} data.ruleBasedSuggestion - Rule-based suggestion
   * @param {string} data.aiSuggestion - AI-generated suggestion
   * @returns {Promise<Object>} Created symptom log
   */
  async createSymptomLog({ symptoms, notes, ruleBasedSuggestion, aiSuggestion }) {
    try {
      const symptomLog = await this.prisma.symptomLog.create({
        data: {
          symptoms: JSON.stringify(symptoms),
          notes: notes || null,
          ruleBasedSuggestion,
          aiSuggestion
        }
      });

      return {
        ...symptomLog,
        symptoms: JSON.parse(symptomLog.symptoms)
      };
    } catch (error) {
      console.error('Database Error - Create Symptom Log:', error);
      throw new Error('Failed to create symptom log entry');
    }
  }

  /**
   * Get symptom log history with pagination
   * @param {number} limit - Number of records to return
   * @param {number} offset - Number of records to skip
   * @returns {Promise<Array>} Array of symptom logs
   */
  async getSymptomHistory(limit = 10, offset = 0) {
    try {
      const logs = await this.prisma.symptomLog.findMany({
        take: limit,
        skip: offset,
        orderBy: {
          createdAt: 'desc'
        }
      });

      return logs.map(log => ({
        ...log,
        symptoms: JSON.parse(log.symptoms)
      }));
    } catch (error) {
      console.error('Database Error - Get Symptom History:', error);
      throw new Error('Failed to retrieve symptom history');
    }
  }

  /**
   * Get total count of symptom logs
   * @returns {Promise<number>} Total count
   */
  async getSymptomLogCount() {
    try {
      return await this.prisma.symptomLog.count();
    } catch (error) {
      console.error('Database Error - Get Count:', error);
      throw new Error('Failed to get symptom log count');
    }
  }

  /**
   * Get a specific symptom log by ID
   * @param {string} id - Symptom log ID
   * @returns {Promise<Object|null>} Symptom log or null
   */
  async getSymptomLogById(id) {
    try {
      const log = await this.prisma.symptomLog.findUnique({
        where: { id }
      });

      if (log) {
        return {
          ...log,
          symptoms: JSON.parse(log.symptoms)
        };
      }

      return null;
    } catch (error) {
      console.error('Database Error - Get Symptom Log by ID:', error);
      throw new Error('Failed to retrieve symptom log');
    }
  }

  /**
   * Delete a symptom log by ID
   * @param {string} id - Symptom log ID
   * @returns {Promise<boolean>} Success status
   */
  async deleteSymptomLog(id) {
    try {
      await this.prisma.symptomLog.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      console.error('Database Error - Delete Symptom Log:', error);
      throw new Error('Failed to delete symptom log');
    }
  }

  /**
   * Close database connection
   */
  async disconnect() {
    await this.prisma.$disconnect();
  }
}

module.exports = new DatabaseService();
