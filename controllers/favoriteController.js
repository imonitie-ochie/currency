const Favorite = require('../models/Favorite');

// POST /api/favorites
exports.addFavorite = async (req, res, next) => {
  try {
    const { fromCurrency, toCurrency } = req.body;
    const favorite = await Favorite.create({
      user: req.user._id,
      fromCurrency: fromCurrency.toUpperCase(),
      toCurrency: toCurrency.toUpperCase()
    });
    res.status(201).json(favorite);
  } catch (error) {
    next(error);
  }
};

// GET /api/favorites
exports.getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id });
    res.json(favorites);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/favorites/:id
exports.deleteFavorite = async (req, res, next) => {
  try {
    await Favorite.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Favorite removed' });
  } catch (error) {
    next(error);
  }
};