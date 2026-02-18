const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { addFavorite, getFavorites, deleteFavorite } = require('../controllers/favoriteController');
const router = express.Router();

router.use(protect); // all routes below require auth
router.route('/').post(addFavorite).get(getFavorites);
router.delete('/:id', deleteFavorite);

module.exports = router;