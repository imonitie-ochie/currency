const exchangeService = require('../services/exchangeRateService');

exports.getHistorical = async (req, res, next) => {
  try {
    const { from, to, startDate, endDate } = req.query;
    const data = await exchangeService.getHistoricalRates(from, to, startDate, endDate);
    res.json(data);
  } catch (error) {
    next(error);
  }
};