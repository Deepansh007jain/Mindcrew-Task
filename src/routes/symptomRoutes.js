/**
 * Symptom routes
 * Defines all API endpoints for symptom analysis
 */

const express = require('express');
const router = express.Router();
const symptomController = require('../controllers/symptomController');
const { validateSymptomAnalysis, validateHistoryQuery, validateIdParam } = require('../middleware/validation');

// POST /api/symptoms - Analyze symptoms
router.post('/', validateSymptomAnalysis, symptomController.analyzeSymptoms);

// GET /api/symptoms/history - Get symptom analysis history
router.get('/history', validateHistoryQuery, symptomController.getHistory);

// GET /api/symptoms/common - Get common symptoms list
router.get('/common', symptomController.getCommonSymptoms);

// GET /api/symptoms/:id - Get specific symptom log
router.get('/:id', validateIdParam, symptomController.getSymptomLog);

// DELETE /api/symptoms/:id - Delete specific symptom log
router.delete('/:id', validateIdParam, symptomController.deleteSymptomLog);

module.exports = router;
