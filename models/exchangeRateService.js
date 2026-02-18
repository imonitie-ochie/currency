
exports.getHistoricalRates = async (base, symbols, startDate, endDate) => {
  try {
    const response = await axios.get(`${process.env.EXCHANGE_RATE_BASE_URL}/timeseries`, {
      params: {
        start_date: startDate,
        end_date: endDate,
        base: base,
        symbols: symbols,
        // Optional: add 'amount' if you need conversion
        // format: 'json' (default)
      }
    });
    
    if (!response.data.success) {
      throw new Error(response.data.error?.info || 'Failed to fetch historical rates');
    }
    
    return response.data;
  } catch (error) {
    console.error('Error fetching historical rates:', error.message);
    throw error;
  }
};

exports.getLiveRate = async (from, to) => {
  try {
    // Using latest endpoint with specific symbols to minimize data
    const response = await axios.get(`${EXCHANGE_RATE_BASE_URL}/latest`, {
      params: {
        base: from,
        symbols: to,
        // amount: 1 (default)
      }
    });
    
    if (!response.data.success) {
      throw new Error(response.data.error?.info || 'Failed to fetch live rate');
    }
    
    const rate = response.data.rates[to];
    if (!rate) {
      throw new Error(`Currency ${to} not supported or not available for base ${from}`);
    }
    
    return rate;
  } catch (error) {
    console.error('Error fetching live rate:', error.message);
    throw error;
  }
};