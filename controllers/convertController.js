const exchangeService = require('../services/exchangeRateService');

// @desc    Convert currency
exports.convert = async (req, res, next) => {
  try {
    const { from, to, amount } = req.query;
    if (!from || !to || !amount) {
      return res.status(400).json({ message: 'Missing parameters' });
    }
    const result = await exchangeService.convertCurrency(from.toUpperCase(), to.toUpperCase(), parseFloat(amount));
    res.json(result);
  } catch (error) {
    next(error);
  }
};

// @desc    Reverse conversion (simple helper)
exports.reverse = (req, res) => {
  const { from, to, amount } = req.query;
  res.redirect(`/convert?from=${to}&to=${from}&amount=${amount}`);
};