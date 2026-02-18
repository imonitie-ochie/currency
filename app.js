require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRouters');
const convertRoutes = require('./routes/convertRoutes');
const { errorHandler } = require('./middleware/errorHandler');
const rateLimit = require('express-rate-limit');// src/app.js
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger')// In app.js
const alertRoutes = require('./routes/alertRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');


connectDB();
const app = express();
app.use(express.json());



const cron = require('node-cron');
const { checkAlerts } = require('./services/alertChecker');


cron.schedule('*/5 * * * *', () => {
  console.log('Running alert checker...');
  checkAlerts().catch(err => console.error(err));
});






// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', convertRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/favorites', favoriteRoutes);

app.use(errorHandler);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));