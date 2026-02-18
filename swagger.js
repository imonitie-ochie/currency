// src/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Currency Converter API',
      version: '1.0.0',
      description: 'A simple API for real-time currency conversion, historical data, and rate alerts',
    },
    servers: [
      {
        url: 'http://localhost:5000/api', // change to your production URL later
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  // Path to the API docs (your route files)
  apis: ['./src/routes/*.js'], // adjust if your routes are elsewhere
};

module.exports = swaggerJsdoc(options);