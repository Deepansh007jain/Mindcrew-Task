/**
 * Main server file
 * Express server configuration and startup
 */

require('dotenv').config();
const express = require('express');
const path = require('path');

// Import middleware
const { cors, helmet } = require('./middleware/security');
const { devLogger, prodLogger, errorLogger } = require('./middleware/logger');
const { generalLimiter, symptomAnalysisLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const symptomRoutes = require('./routes/symptomRoutes');

// Import services
const databaseService = require('./services/databaseService');
const geminiService = require('./services/geminiService');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3001;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    // Security middleware
    this.app.use(helmet);
    this.app.use(cors);

    // Rate limiting
    this.app.use(generalLimiter);

    // Logging
    if (process.env.NODE_ENV === 'production') {
      this.app.use(prodLogger);
    } else {
      this.app.use(devLogger);
    }
    this.app.use(errorLogger);

    // Body parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Request logging
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
      next();
    });
  }

  setupRoutes() {
    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'Server is healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
      });
    });

    // API health check
    this.app.get('/api/health', async (req, res) => {
      try {
        // Check database connection
        await databaseService.getSymptomLogCount();
        
        // Check Gemini API availability
        const geminiAvailable = geminiService.isAvailable();

        res.status(200).json({
          success: true,
          message: 'API is healthy',
          timestamp: new Date().toISOString(),
          services: {
            database: 'connected',
            gemini_api: geminiAvailable ? 'available' : 'unavailable'
          }
        });
      } catch (error) {
        res.status(503).json({
          success: false,
          message: 'API health check failed',
          error: error.message
        });
      }
    });

    // API routes
    this.app.use('/api/symptoms', symptomAnalysisLimiter, symptomRoutes);

    // Root endpoint
    this.app.get('/', (req, res) => {
      res.json({
        success: true,
        message: 'Symptom Helper API',
        version: '1.0.0',
        endpoints: {
          health: '/health',
          api_health: '/api/health',
          symptoms: '/api/symptoms',
          history: '/api/symptoms/history',
          common_symptoms: '/api/symptoms/common'
        },
        documentation: 'https://github.com/your-repo/symptom-helper-backend'
      });
    });

    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        available_endpoints: [
          'GET /',
          'GET /health',
          'GET /api/health',
          'POST /api/symptoms',
          'GET /api/symptoms/history',
          'GET /api/symptoms/common',
          'GET /api/symptoms/:id',
          'DELETE /api/symptoms/:id'
        ]
      });
    });
  }

  setupErrorHandling() {
    // Global error handler
    this.app.use(errorHandler);

    // Handle uncaught exceptions
    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
      this.gracefulShutdown('SIGTERM');
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection at:', promise, 'reason:', reason);
      this.gracefulShutdown('SIGTERM');
    });

    // Handle SIGTERM and SIGINT
    process.on('SIGTERM', () => this.gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => this.gracefulShutdown('SIGINT'));
  }

  async gracefulShutdown(signal) {
    console.log(`Received ${signal}. Starting graceful shutdown...`);
    
    try {
      // Close database connections
      await databaseService.disconnect();
      console.log('Database connections closed');
      
      // Close server
      this.server.close(() => {
        console.log('Server closed');
        process.exit(0);
      });

      // Force close after 10 seconds
      setTimeout(() => {
        console.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
      }, 10000);

    } catch (error) {
      console.error('Error during graceful shutdown:', error);
      process.exit(1);
    }
  }

  async start() {
    try {
      // Test database connection
      await databaseService.getSymptomLogCount();
      console.log('✅ Database connected successfully');

      // Check Gemini API availability
      if (geminiService.isAvailable()) {
        console.log('✅ Gemini API is configured');
      } else {
        console.log('⚠️  Gemini API key not found - AI suggestions will be disabled');
      }

      // Start server
      this.server = this.app.listen(this.port, () => {
        console.log(`🚀 Server running on port ${this.port}`);
        console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log(`🔗 Health check: http://localhost:${this.port}/health`);
        console.log(`📚 API docs: http://localhost:${this.port}/`);
      });

    } catch (error) {
      console.error('❌ Failed to start server:', error);
      process.exit(1);
    }
  }
}

// Start server if this file is run directly
if (require.main === module) {
  const server = new Server();
  server.start();
}

module.exports = Server;
