const Alert = require('../models/Alert');

// @desc    Create a new rate alert
// @route   POST /api/alerts
// @access  Private
exports.createAlert = async (req, res, next) => {
  try {
    const { fromCurrency, toCurrency, targetRate } = req.body;
    const alert = await Alert.create({
      user: req.user._id,
      fromCurrency: fromCurrency.toUpperCase(),
      toCurrency: toCurrency.toUpperCase(),
      targetRate
    });
    res.status(201).json(alert);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all alerts for the logged-in user
// @route   GET /api/alerts
// @access  Private
exports.getAlerts = async (req, res, next) => {
  try {
    const alerts = await Alert.find({ user: req.user._id });
    res.json(alerts);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an alert
// @route   DELETE /api/alerts/:id
// @access  Private
exports.deleteAlert = async (req, res, next) => {
  try {
    await Alert.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Alert removed' });
  } catch (error) {
    next(error);
  }
};