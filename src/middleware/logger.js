/**
 * Logging middleware
 * Morgan configuration for request logging
 */

const morgan = require('morgan');

// Custom morgan format
const customFormat = (tokens, req, res) => {
  return [
    tokens.date(req, res, 'iso'),
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens.res(req, res, 'content-length'),
    '-',
    tokens['response-time'](req, res),
    'ms',
    '-',
    tokens['remote-addr'](req, res)
  ].join(' ');
};

// Development logger
const devLogger = morgan(customFormat, {
  skip: (req, res) => {
    // Skip logging for health check endpoints
    return req.url === '/health' || req.url === '/api/health';
  }
});

// Production logger
const prodLogger = morgan('combined', {
  skip: (req, res) => {
    // Skip logging for health check endpoints
    return req.url === '/health' || req.url === '/api/health';
  }
});

// Error logger
const errorLogger = morgan('combined', {
  skip: (req, res) => res.statusCode < 400,
  stream: {
    write: (message) => {
      console.error('Error Log:', message.trim());
    }
  }
});

module.exports = {
  devLogger,
  prodLogger,
  errorLogger
};
