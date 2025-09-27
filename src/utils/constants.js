/**
 * Application constants
 * Centralized configuration and constants
 */

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503
};

const ERROR_MESSAGES = {
  VALIDATION_ERROR: 'Validation failed',
  INVALID_REQUEST: 'Invalid request data',
  NOT_FOUND: 'Resource not found',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  RATE_LIMIT_EXCEEDED: 'Rate limit exceeded',
  INTERNAL_ERROR: 'Internal server error',
  DATABASE_ERROR: 'Database operation failed',
  GEMINI_API_ERROR: 'AI service temporarily unavailable',
  INVALID_SYMPTOMS: 'Invalid symptoms provided',
  INVALID_ID: 'Invalid ID provided'
};

const SUCCESS_MESSAGES = {
  SYMPTOMS_ANALYZED: 'Symptoms analyzed successfully',
  HISTORY_RETRIEVED: 'History retrieved successfully',
  COMMON_SYMPTOMS_RETRIEVED: 'Common symptoms retrieved successfully',
  SYMPTOM_LOG_RETRIEVED: 'Symptom log retrieved successfully',
  SYMPTOM_LOG_DELETED: 'Symptom log deleted successfully',
  HEALTH_CHECK: 'Service is healthy'
};

const VALIDATION_RULES = {
  SYMPTOMS: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 50,
    MAX_ITEMS: 20
  },
  NOTES: {
    MAX_LENGTH: 1000
  },
  PAGINATION: {
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
    DEFAULT_OFFSET: 0
  }
};

const SEVERITY_LEVELS = {
  LOW: 'low',
  MODERATE: 'moderate',
  HIGH: 'high',
  EMERGENCY: 'emergency'
};

const RATE_LIMITS = {
  GENERAL: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100
  },
  SYMPTOM_ANALYSIS: {
    WINDOW_MS: 5 * 60 * 1000, // 5 minutes
    MAX_REQUESTS: 10
  }
};

module.exports = {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  VALIDATION_RULES,
  SEVERITY_LEVELS,
  RATE_LIMITS
};
