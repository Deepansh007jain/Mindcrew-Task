/**
 * Validation middleware for request validation
 */

const { body, query, param } = require('express-validator');

const validateSymptomAnalysis = [
  body('symptoms')
    .isArray({ min: 1 })
    .withMessage('Symptoms must be a non-empty array')
    .custom((symptoms) => {
      if (!symptoms.every(symptom => typeof symptom === 'string' && symptom.trim().length > 0)) {
        throw new Error('All symptoms must be non-empty strings');
      }
      return true;
    }),
  body('notes')
    .optional()
    .isString()
    .withMessage('Notes must be a string')
    .isLength({ max: 1000 })
    .withMessage('Notes must not exceed 1000 characters')
];

const validateHistoryQuery = [
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be an integer between 1 and 100'),
  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Offset must be a non-negative integer')
];

const validateIdParam = [
  param('id')
    .isString()
    .withMessage('ID must be a string')
    .isLength({ min: 1 })
    .withMessage('ID cannot be empty')
];

module.exports = {
  validateSymptomAnalysis,
  validateHistoryQuery,
  validateIdParam
};
