const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fromCurrency: { type: String, required: true },
  toCurrency: { type: String, required: true },
  targetRate: { type: Number, required: true },
  isTriggered: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Alert', AlertSchema);