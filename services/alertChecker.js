const Alert = require('../models/Alert');
const exchangeService = require('./exchangeRateService');

exports.checkAlerts = async () => {
  const alerts = await Alert.find({ isTriggered: false });
  for (const alert of alerts) {
    const rate = await exchangeService.getLiveRate(alert.fromCurrency, alert.toCurrency);
    if (rate >= alert.targetRate) {
      alert.isTriggered = true;
      await alert.save();
      // Send notification (email, SMS, push) – integrate with a service like SendGrid, Twilio, or Firebase
      console.log(`Alert triggered for user ${alert.user}: ${alert.fromCurrency}->${alert.toCurrency} at ${rate}`);
    }
  }
};