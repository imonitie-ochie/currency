const axios = require('axios');

let ratesCache = null;
let lastFetch = 0;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

const fetchRates = async (base = 'USD') => {
  const now = Date.now();
  if (ratesCache && lastFetch + CACHE_DURATION > now) {
    return ratesCache;
  }
  try {
    const response = await axios.get(`${process.env.EXCHANGE_RATE_BASE_URL}${base}`, {
      params: { access_key: process.env.EXCHANGE_RATE_API_KEY }
    });
    ratesCache = response.data;
    lastFetch = now;
    return ratesCache;
  } catch (error) {
    throw new Error('Failed to fetch exchange rates');
  }
};

exports.convertCurrency = async (from, to, amount) => {
  const data = await fetchRates(from);
  const rate = data.rates[to];
  if (!rate) throw new Error('Currency not supported');
  return { from, to, amount, convertedAmount: amount * rate, rate };
};