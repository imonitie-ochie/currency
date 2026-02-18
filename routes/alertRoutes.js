const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { createAlert, getAlerts, deleteAlert } = require('../controllers/alertController');
const router = express.Router();

router.use(protect); // all routes require authentication
router.route('/').post(createAlert).get(getAlerts);
router.delete('/:id', deleteAlert);

module.exports = router;